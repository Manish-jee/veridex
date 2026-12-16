import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { orderSchema } from "@/lib/schemas";
import { notify } from "@/lib/notify";

// NOTE: no payment details (card / bank numbers) are ever sent to or stored by this API —
// only the chosen payment *method*. A real processor (e.g. Stripe) would handle those.
export async function POST(req: Request) {
  return handle(req, { bucket: "orders", schema: orderSchema }, async ({ email, ...data }) => {
    const account = await db().account.findUnique({ where: { email }, select: { id: true } });
    if (!account) return json({ error: "No account found for this email. Please create your account first." }, 404);
    const row = await db().order.create({ data: { ...data, accountId: account.id } });
    await notify(`New order — ${email}`, { ...data, orderId: row.id });
    return json({ ok: true, id: row.id }, 201);
  });
}
