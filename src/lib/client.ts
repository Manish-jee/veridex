export type ApiResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; error: string; fields?: Record<string, string> };

export async function postJson(url: string, body: unknown): Promise<ApiResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, data };
    const first = data.fields ? Object.values(data.fields as Record<string, string>)[0] : "";
    return { ok: false, error: [data.error, first && data.error?.startsWith("Please check") ? `(${first})` : ""].filter(Boolean).join(" ") || "Request failed.", fields: data.fields };
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}

/** Read the template's uncontrolled `<label class="ob-f">Text<input/></label>` fields as { "Text": value }. */
export function collectLabeled(root: ParentNode = document): { fields: Record<string, string>; checks: boolean[] } {
  const fields: Record<string, string> = {};
  root.querySelectorAll("label.ob-f").forEach((l) => {
    const key = [...l.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    const c = l.querySelector<HTMLInputElement>("input,select,textarea");
    if (key && c) fields[key] = c.value.trim();
  });
  const checks = [...root.querySelectorAll<HTMLInputElement>(".ob-chk input[type=checkbox]")].map((c) => c.checked);
  return { fields, checks };
}
