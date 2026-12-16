// Optional email notification via Resend's REST API. No-ops when not configured,
// and never fails the request — the submission is already saved.
export async function notify(subject: string, lines: Record<string, unknown>) {
  const key = process.env.RESEND_API_KEY, to = process.env.NOTIFY_EMAIL;
  if (!key || !to) return;
  const text = Object.entries(lines).map(([k, v]) => `${k}: ${v ?? "-"}`).join("\n");
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "VeriDex Website <onboarding@resend.dev>", to: [to], subject, text }),
    });
  } catch (e) {
    console.error("[notify]", e);
  }
}
