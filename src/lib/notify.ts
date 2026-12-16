import nodemailer from "nodemailer";

// Email delivery. Two providers are supported; the first configured one wins:
//   1. SMTP  (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS)  — e.g. Gmail with an App Password
//   2. Resend (RESEND_API_KEY)
// Everything here returns false when nothing is configured and never throws —
// a failed email must not fail the request.
const FROM = () => process.env.EMAIL_FROM || process.env.SMTP_USER || "VeriDex <onboarding@resend.dev>";

let transport: nodemailer.Transporter | null = null;
function smtp() {
  const host = process.env.SMTP_HOST;
  if (!host || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

export const emailConfigured = () => !!(smtp() || process.env.RESEND_API_KEY);

export async function sendEmail(to: string, subject: string, text: string, html?: string) {
  try {
    const t = smtp();
    if (t) {
      await t.sendMail({ from: FROM(), to, subject, text, html });
      return true;
    }
    const key = process.env.RESEND_API_KEY;
    if (!key) return false;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM(), to: [to], subject, text, html }),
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
