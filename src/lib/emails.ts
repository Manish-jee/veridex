import { sendEmail } from "@/lib/notify";
import { SITE } from "@/lib/site";

// Automatic emails sent to the person who submitted a form.
// Every function returns a Promise<boolean> and never throws (see sendEmail).
// When no email provider is configured they simply return false.

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, bodyHtml: string) {
  return `<!doctype html><html><body style="margin:0;background:#FFF8F2;font-family:Segoe UI,Arial,sans-serif;color:#3F1D0D">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #EEDCC9">
<tr><td style="background:#902F17;padding:22px 32px;color:#fff;font-size:22px;font-weight:800;letter-spacing:-.3px">${esc(SITE.name)}</td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 16px;font-size:22px;color:#902F17">${esc(title)}</h1>
${bodyHtml}
</td></tr>
<tr><td style="padding:20px 32px;background:#FBF1E8;font-size:12px;color:#6B4A3C">
${esc(SITE.legalName)} · ${esc(SITE.tagline)}<br>
Questions? Reply to this email or write to <a href="mailto:${esc(SITE.email)}" style="color:#C24E20">${esc(SITE.email)}</a>.
</td></tr></table></td></tr></table></body></html>`;
}

const p = (s: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6">${s}</p>`;
const rows = (r: [string, unknown][]) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;font-size:14px">${r
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `<tr><td style="padding:3px 16px 3px 0;color:#6B4A3C">${esc(k)}</td><td style="padding:3px 0"><b>${esc(v)}</b></td></tr>`)
    .join("")}</table>`;
const plain = (html: string) =>
  html.replace(/<\/td><td[^>]*>/g, ": ").replace(/<br\s*\/?>|<\/(p|tr|h1)>/g, "\n").replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n").trim();

function send(to: string, subject: string, title: string, body: string) {
  return sendEmail(to, subject, plain(body), layout(title, body));
}

export const contactReceived = (to: string, d: { firstName: string; company: string; interest: string }) =>
  send(to, "We received your message — VeriDex", `Thanks for contacting us, ${d.firstName}`,
    p(`Hi ${esc(d.firstName)},`) +
    p("Thank you for reaching out. We have received your inquiry and a member of our team will get back to you within one business day.") +
    rows([["Company", d.company], ["Area of interest", d.interest]]) +
    p("If anything changes in the meantime, just reply to this email."));

export const demoReceived = (to: string, d: { firstName: string; kind: string; product: string; orgName: string; preferredAt?: string }) =>
  send(to, d.kind === "guided" ? "Your guided demo request — VeriDex" : "Your VeriDex sandbox request",
    d.kind === "guided" ? "Your guided demo is requested" : "Your sandbox demo is on its way",
    p(`Hi ${esc(d.firstName)},`) +
    p(d.kind === "guided"
      ? "Thanks for requesting a guided demo. Our team will confirm your preferred time shortly and send you a calendar invite."
      : "Thanks for requesting a sandbox demo. Our team will email your sandbox access details shortly.") +
    rows([["Product", d.product], ["Organization", d.orgName], ["Preferred time", d.preferredAt?.replace("T", " ")]]) +
    p("Need to change something? Reply to this email."));

export const verificationCode = (to: string, code: string) =>
  send(to, "Your VeriDex verification code", "Verify your email",
    p("Use this code to verify your email address and continue setting up your VeriDex account:") +
    `<p style="margin:6px 0 18px;font-size:34px;letter-spacing:8px;font-weight:800;color:#C24E20">${esc(code)}</p>` +
    p("This code expires in 10 minutes. If you did not request it, you can safely ignore this email."));

export const welcome = (to: string, firstName: string) =>
  send(to, "Welcome to VeriDex", "Your email is verified",
    p(`Hi ${esc(firstName)},`) +
    p("Your VeriDex account is ready. Next, choose your package, tell us about your organization and complete payment to activate your workspace."));

export const orderConfirmed = (
  to: string, firstName: string,
  o: { id: string; billing: string; seats: number; products: { product: string; tier: string }[]; totalPerPeriod: number },
) =>
  send(to, "Your VeriDex order confirmation", "Order confirmed",
    p(`Hi ${esc(firstName)},`) +
    p("Thank you for your order. Our team is setting up your workspace and will email your sign-in details shortly.") +
    rows([
      ["Order reference", o.id.slice(0, 8).toUpperCase()],
      ["Products", o.products.map((x) => `${x.product} (${x.tier})`).join(", ")],
      ["Seats", o.seats],
      ["Billing", o.billing],
      ["Total per period", `$${o.totalPerPeriod.toLocaleString("en-US")}`],
    ]) +
    p("Keep this email for your records."));
