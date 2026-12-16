import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { signupSchema } from "@/lib/schemas";
import { hashPassword } from "@/lib/password";
import { issueCode } from "@/lib/verification";

export async function POST(req: Request) {
  // Stricter limit: this endpoint hashes passwords and reveals duplicate emails.
  return handle(req, { bucket: "signup", schema: signupSchema, max: 5 }, async ({ password, agree: _agree, ...data }) => {
    const existing = await db().account.findUnique({ where: { email: data.email } });
    if (existing?.emailVerifiedAt) {
      return json({ error: "An account with this email already exists. Try signing in.", fields: { email: "Already registered" } }, 409);
    }
    const passwordHash = await hashPassword(password);
    // An abandoned, never-verified signup can be retried with the same email.
    const account = existing
      ? await db().account.update({ where: { id: existing.id }, data: { ...data, passwordHash } })
      : await db().account.create({ data: { ...data, passwordHash } });
    const devCode = await issueCode(account.id, account.email);
    return json({ ok: true, email: account.email, ...(devCode ? { devCode } : {}) }, 201);
  });
}
