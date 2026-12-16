import type { Metadata } from "next";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/session";
import AdminLogin from "./AdminLogin";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const fmt = (d: Date) => d.toISOString().replace("T", " ").slice(0, 16);

function Table({ title, rows }: { title: string; rows: Record<string, unknown>[] }) {
  const cols = rows[0] ? Object.keys(rows[0]) : [];
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 style={{ margin: "0 0 8px" }}>{title} <small style={{ fontWeight: 400, color: "#666" }}>({rows.length} latest)</small></h2>
      {rows.length === 0 ? <p style={{ color: "#666" }}>Nothing yet.</p> : (
        <div style={{ overflowX: "auto", border: "1px solid #ddd", borderRadius: 8 }}>
          <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13 }}>
            <thead><tr>{cols.map((c) => <th key={c} style={{ textAlign: "left", padding: "8px 10px", background: "#f6f6f6", whiteSpace: "nowrap" }}>{c}</th>)}</tr></thead>
            <tbody>{rows.map((r, i) => (
              <tr key={i}>{cols.map((c) => <td key={c} style={{ padding: "8px 10px", borderTop: "1px solid #eee", verticalAlign: "top", maxWidth: 320 }}>{String(r[c] ?? "")}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin />;
  const d = db();
  const [contacts, demos, accounts, orders] = await Promise.all([
    d.contactInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    d.demoRequest.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    d.account.findMany({ orderBy: { createdAt: "desc" }, take: 100, select: { firstName: true, lastName: true, email: true, jobTitle: true, country: true, emailVerifiedAt: true, createdAt: true } }),
    d.order.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { account: { select: { email: true } } } }),
  ]);
  return (
    <main style={{ maxWidth: 1400, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1>VeriDex admin</h1>
      <Table title="Contact inquiries" rows={contacts.map(({ id: _i, ...r }) => ({ ...r, createdAt: fmt(r.createdAt) }))} />
      <Table title="Demo requests" rows={demos.map(({ id: _i, ...r }) => ({ ...r, createdAt: fmt(r.createdAt) }))} />
      <Table title="Accounts" rows={accounts.map((r) => ({ ...r, emailVerifiedAt: r.emailVerifiedAt ? fmt(r.emailVerifiedAt) : "not verified", createdAt: fmt(r.createdAt) }))} />
      <Table title="Orders" rows={orders.map((o) => ({ account: o.account.email, billing: o.billing, seats: o.seats, products: JSON.stringify(o.products), payment: o.paymentMethod, total: o.totalPerPeriod, status: o.status, createdAt: fmt(o.createdAt) }))} />
    </main>
  );
}
