import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { verifySchema } from "@/lib/schemas";
import { checkCode } from "@/lib/verification";
import { welcome } from "@/lib/emails";
import { startUserSession } from "@/lib/session";

const MESSAGES = {
  invalid: "That code is incorrect.",
  expired: "That code has expired. Request a new one.",
  locked: "Too many incorrect attempts. Request a new code.",
  none: "No active code. Request a new one.",
} as const;

export async function POST(req: Request) {
  return handle(req, { bucket: "verify", schema: verifySchema, max: 10 }, async ({ email, code }) => {
    const account = await db().account.findUnique({ where: { email }, select: { id: true, email: true, firstName: true } });
    const result = account ? await checkCode(account.id, code) : "none";
    if (!account || result !== "ok") return json({ error: MESSAGES[result === "ok" ? "none" : result] }, 400);
    await db().account.update({ where: { id: account.id }, data: { emailVerifiedAt: new Date() } });
    await startUserSession(account.id);
    await welcome(account.email, account.firstName);
    return json({ ok: true });
  });
}
