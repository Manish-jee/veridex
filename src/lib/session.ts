import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const USER_COOKIE = "vx_session";
export const ADMIN_COOKIE = "vx_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) {
    if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is not set");
    return new TextEncoder().encode("dev-only-insecure-secret-change-me-0123456789");
  }
  return new TextEncoder().encode(s);
}

async function sign(payload: Record<string, string>, maxAge = MAX_AGE) {
  return new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${maxAge}s`).sign(secret());
}

async function read(name: string): Promise<Record<string, unknown> | null> {
  const token = (await cookies()).get(name)?.value;
  if (!token) return null;
  try {
    return (await jwtVerify(token, secret())).payload;
  } catch {
    return null;
  }
}

const cookieOpts = (maxAge: number) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});

export async function startUserSession(accountId: string) {
  (await cookies()).set(USER_COOKIE, await sign({ sub: accountId }), cookieOpts(MAX_AGE));
}
export async function endUserSession() {
  (await cookies()).delete(USER_COOKIE);
}
export async function currentAccountId() {
  const p = await read(USER_COOKIE);
  return typeof p?.sub === "string" ? p.sub : null;
}

export async function startAdminSession() {
  (await cookies()).set(ADMIN_COOKIE, await sign({ role: "admin" }, 60 * 60 * 8), cookieOpts(60 * 60 * 8));
}
export async function isAdmin() {
  return (await read(ADMIN_COOKIE))?.role === "admin";
}
