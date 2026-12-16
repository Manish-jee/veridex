import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/notify";

const TTL_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

const hash = (code: string) => createHash("sha256").update(code).digest("hex");

/** Create a fresh 6-digit code for the account (invalidating older ones) and email it. */
export async function issueCode(accountId: string, email: string) {
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db().emailCode.deleteMany({ where: { accountId } });
  await db().emailCode.create({ data: { accountId, codeHash: hash(code), expiresAt: new Date(Date.now() + TTL_MS) } });
  const sent = await sendEmail(email, "Your VeriDex verification code", `Your VeriDex verification code is ${code}. It expires in 10 minutes.`);
  // Local development without an email provider: surface the code so the flow can be tested.
  const dev = process.env.NODE_ENV !== "production" && !sent;
  if (dev) console.log(`[verification] code for ${email}: ${code}`);
  return dev ? code : undefined;
}

export type CheckResult = "ok" | "invalid" | "expired" | "locked" | "none";

export async function checkCode(accountId: string, code: string): Promise<CheckResult> {
  const row = await db().emailCode.findFirst({ where: { accountId }, orderBy: { createdAt: "desc" } });
  if (!row) return "none";
  if (row.expiresAt < new Date()) return "expired";
  if (row.attempts >= MAX_ATTEMPTS) return "locked";
  const a = Buffer.from(hash(code)), b = Buffer.from(row.codeHash);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    await db().emailCode.update({ where: { id: row.id }, data: { attempts: { increment: 1 } } });
    return "invalid";
  }
  await db().emailCode.deleteMany({ where: { accountId } });
  return "ok";
}
