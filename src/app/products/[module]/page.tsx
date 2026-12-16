import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "@/styles/products.css";
import { SITE } from "@/lib/site";
import { MODULES, findModule, moduleScene, moduleAlt, buyHref } from "@/lib/products";
import MotionScene from "@/components/MotionScene";
import { ProductsHeader, ProductsFooter, MotionScripts } from "@/components/ProductsChrome";

type Props = { params: Promise<{ module: string }> };

export function generateStaticParams() {
  return MODULES.map((m) => ({ module: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = findModule((await params).module);
  if (!m) return {};
  const title = `${m.name} — ${m.domain.name}`;
  const path = `/products/${m.slug}`;
  return {
    title,
    description: m.tagline + " " + m.description.slice(0, 120),
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE.name}`, description: m.tagline, url: path, type: "website", siteName: SITE.name },
  };
}

const LIFECYCLE = [
  ["distribution", "Distribution"],
  ["policy", "Policy & Underwriting"],
  ["billing", "Accounting & Billing"],
  ["claims", "Claims"],
  ["legal", "Legal & Compliance"],
];

export default async function ModulePage({ params }: Props) {
  const m = findModule((await params).module);
  if (!m) notFound();
  const d = m.domain;
  const buyable = d.cta[1] === "/buy-now";
  const buyTo = buyable ? (["distribution", "policy", "legal"].includes(d.id) ? buyHref(d.id) : "/buy-now") : "/contact";
  const buyLabel = buyable ? `Buy ${d.name}` : "Discuss the roadmap";
  const siblings = MODULES.filter((x) => x.domain.id === d.id);
  const idx = MODULES.findIndex((x) => x.slug === m.slug);
  const prev = idx > 0 && MODULES[idx - 1].domain.id === d.id ? MODULES[idx - 1] : null;
  const next = idx < MODULES.length - 1 && MODULES[idx + 1].domain.id === d.id ? MODULES[idx + 1] : null;
  const related = [...MODULES.filter((x) => x.slug !== m.slug && x.domain.id === d.id), ...MODULES.filter((x) => x.domain.id !== d.id)].slice(0, 3);
  const back = `/products#${d.id}.${m.slug.replace(/-/g, "_")}`;

  return (
    <div className="vx pg-products">
      <ProductsHeader />
      <section className="mesh">
        <div className="blob blob-a" aria-hidden="true" />
        <div className="blob blob-b" aria-hidden="true" />
        <div className="wrap" style={{ position: "relative", paddingTop: 120, paddingBottom: 120, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 28 }}>
          <nav className="crumbs in" aria-label="Breadcrumb" style={{ justifyContent: "center" }}>
            <Link href="/products">Products</Link><span aria-hidden="true">/</span>
            <Link href={back}>{d.name}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{m.name}</span>
          </nav>
          <span className="pill in"><span className="dot" />{d.name} · Module {m.index + 1} of {m.total}{m.planned ? " · Planned" : ""}</span>
          <h1 className="h-xl in d1" style={{ maxWidth: 1000 }}><span className="gt">{m.name}</span></h1>
          <p className="lead in d2" style={{ margin: "0 auto" }}>{m.tagline}</p>
          <div className="in d3" style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <Link href={buyTo} className="btn btn-g">{buyLabel} <span className="arr" aria-hidden="true">→</span></Link>
            <Link href="/contact" className="btn btn-w">Talk to VeriDex</Link>
          </div>
        </div>
      </section>

      <div className="subbar">
        <div className="wrap in2">
          <Link href={back} aria-label={`Back to ${d.name}`}>← {d.name}</Link>
          <b>{m.name}</b>
          <nav aria-label="On this page" style={{ display: "flex", gap: 24 }}>
            <a href="#overview">Overview</a><a href="#capabilities">Capabilities</a><a href="#fit">Where it fits</a><a href="#more">Related</a>
          </nav>
          <span className="sp" />
          <Link href={buyTo}>{buyLabel}</Link>
        </div>
      </div>

      <main>
        <section id="overview" className="sec" style={{ scrollMarginTop: 140 }}>
          <div className="wrap split">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <span className="mono">Overview</span>
              <h2 className="h-2">{m.tagline}</h2>
              <p className="lead">{m.description}</p>
            </div>
            <MotionScene scene={moduleScene(m.name)} label={`${m.name} — animated illustration`} />
          </div>
        </section>

        <section id="capabilities" className="sec tint" style={{ scrollMarginTop: 140 }}>
          <div className="wrap">
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
              <span className="mono">Capabilities</span>
              <h2 className="h-2">What {m.name} does</h2>
              <p className="lead">Capabilities as described for this module. Scope and availability vary by package and implementation.</p>
            </div>
            <div className="capg">{m.bullets.map((b) => <div className="capi" key={b}><span>{b}</span></div>)}</div>
          </div>
        </section>

        <section id="fit" className="sec" style={{ scrollMarginTop: 140 }}>
          <div className="wrap">
            <span className="mono">Where it fits</span>
            <h2 className="h-2" style={{ margin: "14px 0 28px" }}>One step in a connected insurance lifecycle</h2>
            <div className="flow" aria-label="Insurance lifecycle">
              {LIFECYCLE.map(([id, label], i) => (
                <span key={id} style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                  <Link href={`/products#${id}`} className={id === d.id ? "chip on lnk" : "chip lnk"} aria-current={id === d.id ? "true" : undefined}>{label}</Link>
                  {i < LIFECYCLE.length - 1 && <span className="arr" aria-hidden="true">→</span>}
                </span>
              ))}
            </div>
            <blockquote><p>{m.workflow}</p></blockquote>
          </div>
        </section>

        {(prev || next) && (
          <section className="sec" style={{ paddingTop: 0 }}>
            <div className="wrap pn">
              {prev ? <Link href={`/products/${prev.slug}`} className="pnb"><small>← Previous module</small><b>{prev.name}</b><span className="small">{d.name}</span></Link> : <span />}
              {next ? <Link href={`/products/${next.slug}`} className="pnb r"><small>Next module →</small><b>{next.name}</b><span className="small">{d.name}</span></Link> : <span />}
            </div>
          </section>
        )}

        <section id="more" className="sec tint" style={{ scrollMarginTop: 140 }}>
          <div className="wrap">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 40 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <span className="mono">Keep exploring</span>
                <h2 className="h-2">{siblings.length > 1 ? `More in ${d.name}` : "More from VeriDex"}</h2>
              </div>
              <Link href="/products#all" className="btn btn-w">See all products</Link>
            </div>
            <div className="rel">
              {related.map((x) => (
                <Link key={x.slug} href={`/products/${x.slug}`} className="relc">
                  <MotionScene className="rc" scene={moduleScene(x.name)} label={`${x.name} — animated illustration`} />
                  <span className="b">
                    <small>{x.domain.name} · Module {x.index + 1}</small>
                    <b>{x.name}</b>
                    <em>{x.tagline}</em>
                    <u>Explore {x.name} →</u>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ProductsFooter />
      <MotionScripts />
    </div>
  );
}
