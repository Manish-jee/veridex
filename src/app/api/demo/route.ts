import { db } from "@/lib/db";
import { handle, json } from "@/lib/api";
import { demoSchema } from "@/lib/schemas";
import { notify } from "@/lib/notify";

export async function POST(req: Request) {
  return handle(req, { bucket: "demo", schema: demoSchema }, async ({ agree: _agree, ...data }) => {
    const row = await db().demoRequest.create({ data });
    await notify(`New ${data.kind} demo request — ${data.orgName}`, data);
    return json({ ok: true, id: row.id }, 201);
  });
}
