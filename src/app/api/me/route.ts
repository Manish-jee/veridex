import { db } from "@/lib/db";
import { json } from "@/lib/api";
import { currentAccountId } from "@/lib/session";

export async function GET() {
  const id = await currentAccountId();
  const account = id ? await db().account.findUnique({ where: { id }, select: { firstName: true, lastName: true, email: true } }) : null;
  return json({ user: account });
}
