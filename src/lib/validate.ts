// Client-side form validation. Messages are shown with a `data-err` attribute on the field wrapper
// (styled with CSS ::after), so React-rendered markup is never modified.
export type Rule = (value: string, all: Record<string, string>) => string | undefined;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

export const rules = {
  required: (label: string): Rule => (v) => (v.trim() ? undefined : `${label} is required`),
  email: (): Rule => (v) => (!v || EMAIL.test(v) ? undefined : "Enter a valid email address"),
  phone: (): Rule => (v) => (!v || (PHONE.test(v) && v.replace(/\D/g, "").length >= 7) ? undefined : "Enter a valid phone number"),
  max: (n: number): Rule => (v) => (v.length <= n ? undefined : `Use at most ${n} characters`),
  password: (): Rule => (v) =>
    !v ? undefined : v.length < 12 ? "Use at least 12 characters" : !/\d/.test(v) ? "Include a number" : !/[^A-Za-z0-9]/.test(v) ? "Include a symbol" : undefined,
  match: (other: string, msg: string): Rule => (v, all) => (!v || v === all[other] ? undefined : msg),
  futureDate: (): Rule => (v) => (!v || new Date(v).getTime() > Date.now() ? undefined : "Pick a date and time in the future"),
  cardNumber: (): Rule => (v) => {
    if (!v) return undefined;
    const d = v.replace(/[\s-]/g, "");
    if (!/^\d{13,19}$/.test(d)) return "Enter a valid card number";
    let sum = 0, dbl = false;
    for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (dbl) { n *= 2; if (n > 9) n -= 9; } sum += n; dbl = !dbl; }
    return sum % 10 === 0 ? undefined : "Enter a valid card number";
  },
  expiry: (): Rule => (v) => {
    if (!v) return undefined;
    const m = v.replace(/\s/g, "").match(/^(\d{2})\/?(\d{2})$/);
    if (!m) return "Use MM / YY";
    const mo = +m[1], yr = 2000 + +m[2], now = new Date();
    if (mo < 1 || mo > 12) return "Enter a valid month";
    return yr < now.getFullYear() || (yr === now.getFullYear() && mo < now.getMonth() + 1) ? "This card has expired" : undefined;
  },
  cvc: (): Rule => (v) => (!v || /^\d{3,4}$/.test(v) ? undefined : "Enter the 3 or 4 digit code"),
  digits: (label: string, min: number, max: number): Rule => (v) => (!v || new RegExp(`^\\d{${min},${max}}$`).test(v.replace(/\s/g, "")) ? undefined : `Enter a valid ${label}`),
  slug: (): Rule => (v) => (!v || /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/i.test(v) ? undefined : "Use 3–40 letters, numbers or hyphens"),
};

const wired = new WeakSet<Element>();
function wire(root: Element) {
  if (wired.has(root)) return;
  wired.add(root);
  const clear = (e: Event) => {
    const w = (e.target as HTMLElement).closest<HTMLElement>("[data-err]");
    if (w) { w.removeAttribute("data-err"); w.querySelector("input,select,textarea")?.removeAttribute("aria-invalid"); }
  };
  root.addEventListener("input", clear);
  root.addEventListener("change", clear);
}

function labelKey(l: Element) {
  return [...l.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
}

function mark(wrap: HTMLElement, msg: string) {
  wrap.setAttribute("data-err", msg);
  wrap.querySelector("input,select,textarea")?.setAttribute("aria-invalid", "true");
}

/**
 * Validate the template's `<label class="ob-f">Text<input/></label>` fields (rules keyed by the label text)
 * and optionally its `.ob-chk` checkboxes (by index). Returns true when everything is valid.
 * Fields with no rule are skipped; labels ending in "(optional)" are never required.
 */
export function validateLabeled(
  root: ParentNode,
  fieldRules: Record<string, Rule | Rule[]>,
  checks: { index: number; message: string }[] = [],
): boolean {
  const host = (root as Element).addEventListener ? (root as Element) : document.body;
  wire(host);
  const all: Record<string, string> = {};
  const labels = [...root.querySelectorAll<HTMLLabelElement>("label.ob-f")];
  labels.forEach((l) => { const c = l.querySelector<HTMLInputElement>("input,select,textarea"); if (c) all[labelKey(l)] = c.value.trim(); });

  let first: HTMLElement | null = null;
  const fail = (w: HTMLElement, msg: string) => { mark(w, msg); first ||= w; };

  labels.forEach((l) => {
    l.removeAttribute("data-err");
    const key = labelKey(l);
    const rs = fieldRules[key];
    if (!rs) return;
    for (const r of Array.isArray(rs) ? rs : [rs]) {
      const msg = r(all[key] ?? "", all);
      if (msg) { fail(l, msg); break; }
    }
  });

  const boxes = [...root.querySelectorAll<HTMLElement>(".ob-chk")].filter((c) => c.querySelector("input[type=checkbox]"));
  boxes.forEach((b) => b.removeAttribute("data-err"));
  checks.forEach(({ index, message }) => {
    const b = boxes[index];
    if (b && !b.querySelector<HTMLInputElement>("input")!.checked) fail(b, message);
  });

  if (first) {
    (first as HTMLElement).scrollIntoView({ block: "center", behavior: "smooth" });
    (first as HTMLElement).querySelector<HTMLElement>("input,select,textarea")?.focus({ preventScroll: true });
  }
  return !first;
}

/** Validate a plain form by input `name` (used by the contact form). Errors go on the `.fld` wrapper. */
export function validateNamed(form: HTMLFormElement, fieldRules: Record<string, Rule | Rule[]>): boolean {
  wire(form);
  const all: Record<string, string> = {};
  const els = [...form.elements].filter((e): e is HTMLInputElement => "name" in e && !!(e as HTMLInputElement).name);
  els.forEach((e) => { all[e.name] = e.value.trim(); });
  let first: HTMLElement | null = null;
  els.forEach((e) => {
    const wrap = e.closest<HTMLElement>(".fld");
    if (!wrap) return;
    wrap.removeAttribute("data-err");
    const rs = fieldRules[e.name];
    if (!rs) return;
    for (const r of Array.isArray(rs) ? rs : [rs]) {
      const msg = r(all[e.name] ?? "", all);
      if (msg) { mark(wrap, msg); first ||= e; break; }
    }
  });
  if (first) { (first as HTMLElement).scrollIntoView({ block: "center", behavior: "smooth" }); (first as HTMLElement).focus({ preventScroll: true }); }
  return !first;
}
