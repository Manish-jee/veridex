import { NextResponse } from "next/server";
import { ZodError, type ZodType } from "zod";

// Tiny in-memory limiter (per server instance). Enough to blunt form spam;
// swap for Redis/Upstash if the API is ever scaled across instances.
const hits = new Map<string, number[]>();
export function rateLimited(req: Request, bucket: string, max = 8, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

export const json = (body: unknown, status = 200) => NextResponse.json(body, { status });

/** Parse + validate the JSON body, run the handler, and map errors to JSON responses. */
export async function handle<T>(
  req: Request,
  opts: { bucket: string; schema: ZodType<T>; max?: number },
  fn: (data: T) => Promise<NextResponse>,
) {
  if (rateLimited(req, opts.bucket, opts.max)) return json({ error: "Too many requests. Please try again shortly." }, 429);
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "Invalid JSON body." }, 400);
  }
  const parsed = opts.schema.safeParse(raw);
  if (!parsed.success) return json({ error: "Please check the highlighted fields.", fields: fieldErrors(parsed.error) }, 422);
  try {
    return await fn(parsed.data);
  } catch (e) {
    console.error(`[api:${opts.bucket}]`, e);
    return json({ error: "Something went wrong on our side. Please try again." }, 500);
  }
}

function fieldErrors(e: ZodError) {
  const out: Record<string, string> = {};
  for (const i of e.issues) out[String(i.path[0] ?? "_")] ??= i.message;
  return out;
}
