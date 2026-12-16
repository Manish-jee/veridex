import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { signupSchema } from "@/lib/schemas";
import { hashPassword } from "@/lib/password";

export async function POST(req: Request) {
  // Stricter limit: this endpoint hashes passwords and reveals duplicate emails.
  return handle(req, { bucket: "signup", schema: signupSchema, max: 5 }, async ({ password, agree: _agree, ...data }) => {
    const existing = await db().account.findUnique({ where: { email: data.email }, select: { id: true } });
    if (existing) return json({ error: "An account with this email already exists.", fields: { email: "Already registered" } }, 409);
    const row = await db().account.create({ data: { ...data, passwordHash: await hashPassword(password) } });
    return json({ ok: true, id: row.id }, 201);
  });
}
