import { json } from "@/lib/api";
import { endUserSession } from "@/lib/session";

export async function POST() {
  await endUserSession();
  return json({ ok: true });
}
