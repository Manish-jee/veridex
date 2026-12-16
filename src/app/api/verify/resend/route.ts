import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { resendSchema } from "@/lib/schemas";
import { issueCode } from "@/lib/verification";

export async function POST(req: Request) {
  return handle(req, { bucket: "resend", schema: resendSchema, max: 3 }, async ({ email }) => {
    const account = await db().account.findUnique({ where: { email } });
    // Always answer the same way so this can't be used to discover registered emails.
    let devCode: string | undefined;
    if (account && !account.emailVerifiedAt) devCode = await issueCode(account.id, account.email);
    return json({ ok: true, ...(devCode ? { devCode } : {}) });
  });
}
