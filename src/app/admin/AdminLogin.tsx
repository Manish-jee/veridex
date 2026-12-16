"use client";
import { useState, type FormEvent } from "react";
import { postJson } from "@/lib/client";

export default function AdminLogin() {
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!String(new FormData(e.currentTarget).get("password") || "").trim()) { setError("Enter the admin password."); return; }
    const res = await postJson("/api/admin/login", Object.fromEntries(new FormData(e.currentTarget)));
    if (res.ok) window.location.reload();
    else setError(res.error);
  }
  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: "20vh auto", display: "grid", gap: 12, fontFamily: "system-ui" }}>
      <h1 style={{ margin: 0 }}>VeriDex admin</h1>
      <input name="password" type="password" placeholder="Admin password" required autoFocus style={{ padding: 12, fontSize: 16 }} />
      <button type="submit" style={{ padding: 12, fontSize: 16, cursor: "pointer" }}>Sign in</button>
      {error && <p role="alert" style={{ color: "#B42318", margin: 0 }}>{error}</p>}
    </form>
  );
}
