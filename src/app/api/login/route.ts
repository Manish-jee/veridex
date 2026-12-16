import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { loginSchema } from "@/lib/schemas";
import { verifyPassword } from "@/lib/password";
import { startUserSession } from "@/lib/session";

export async function POST(req: Request) {
  return handle(req, { bucket: "login", schema: loginSchema, max: 8 }, async ({ email, password }) => {
    const account = await db().account.findUnique({ where: { email } });
    const ok = account ? await verifyPassword(password, account.passwordHash) : false;
    if (!account || !ok) return json({ error: "Incorrect email or password." }, 401);
    if (!account.emailVerifiedAt) return json({ error: "Please verify your email first.", needsVerification: true }, 403);
    await startUserSession(account.id);
    return json({ ok: true, name: account.firstName });
  });
}
