// Email via Resend's REST API. Everything here no-ops (returns false) when not configured
// and never throws — a failed email must not fail the request.
export async function sendEmail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.EMAIL_FROM || "VeriDex <onboarding@resend.dev>", to: [to], subject, text }),
    });
    if (!res.ok) console.error("[email]", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[email]", e);
    return false;
  }
}

/** Internal notification to the team inbox (NOTIFY_EMAIL). */
export async function notify(subject: string, lines: Record<string, unknown>) {
  const to = process.env.NOTIFY_EMAIL;
  if (!to) return;
  const text = Object.entries(lines).map(([k, v]) => `${k}: ${v ?? "-"}`).join("\n");
  await sendEmail(to, subject, text);
}
