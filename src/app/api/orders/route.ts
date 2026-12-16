import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { orderSchema } from "@/lib/schemas";
import { notify } from "@/lib/notify";
import { currentAccountId } from "@/lib/session";

// NOTE: no payment details (card / bank numbers) are ever sent to or stored by this API —
// only the chosen payment *method*. A real processor (e.g. Stripe) would handle those.
export async function POST(req: Request) {
  return handle(req, { bucket: "orders", schema: orderSchema }, async (data) => {
    const accountId = await currentAccountId();
    if (!accountId) return json({ error: "Please sign in to place an order.", needsLogin: true }, 401);
    const account = await db().account.findUnique({ where: { id: accountId }, select: { email: true } });
    if (!account) return json({ error: "Please sign in to place an order.", needsLogin: true }, 401);
    const row = await db().order.create({ data: { ...data, accountId } });
    await notify(`New order — ${account.email}`, { ...data, orderId: row.id });
    return json({ ok: true, id: row.id }, 201);
  });
}
