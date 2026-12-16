import { timingSafeEqual } from "node:crypto";
import { handle, json } from "@/lib/api";
import { adminLoginSchema } from "@/lib/schemas";
import { startAdminSession } from "@/lib/session";

export async function POST(req: Request) {
  return handle(req, { bucket: "admin", schema: adminLoginSchema, max: 5 }, async ({ password }) => {
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) return json({ error: "Admin access is not configured." }, 503);
    const a = Buffer.from(password), b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return json({ error: "Incorrect password." }, 401);
    await startAdminSession();
    return json({ ok: true });
  });
}
