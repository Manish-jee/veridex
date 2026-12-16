import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { contactSchema } from "@/lib/schemas";
import { notify } from "@/lib/notify";

export async function POST(req: Request) {
  return handle(req, { bucket: "contact", schema: contactSchema }, async (data) => {
    const row = await db().contactInquiry.create({ data });
    await notify(`New contact inquiry — ${data.company}`, data);
    return json({ ok: true, id: row.id }, 201);
  });
}
