"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { DOMAINS, domainScene, moduleKey, moduleSlug, buyHref } from "@/lib/products";
import MotionScene from "@/components/MotionScene";

// Domains whose package can be preselected in the Buy Now flow.
const PRESELECT = ["distribution", "policy", "legal"];
const TABS = [...DOMAINS.map((d) => d.id), "all"];

export default function ProductExplorer() {
  const [tab, setTab] = useState(0);
  const [mod, setMod] = useState<Record<string, number>>({});
  const rootRef = useRef<HTMLElement>(null);

  const fromHash = useCallback(() => {
    const [dom, mk] = window.location.hash.slice(1).split(".");
    const i = TABS.indexOf(dom);
    if (i < 0) return;
    setTab(i);
    const d = DOMAINS[i];
    const mi = d ? d.modules.findIndex((m) => moduleKey(m.name) === mk) : -1;
    if (d && mi >= 0) setMod((p) => ({ ...p, [d.id]: mi }));
    requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);

  useEffect(() => {
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [fromHash]);

  const pick = (i: number) => {
    setTab(i);
    history.replaceState(null, "", `#${TABS[i]}`);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + TABS.length) % TABS.length;
    else return;
    e.preventDefault();
    pick(n);
    document.getElementById(`tab-${TABS[n]}`)?.focus();
  };

  const d = DOMAINS[tab];
  const mi = d ? Math.min(mod[d.id] ?? 0, d.modules.length - 1) : 0;
  const m = d?.modules[mi];
  const buyable = !!d && d.cta[1] === "/buy-now";

  return (
    <section id="domains" ref={rootRef} className="sec tint" style={{ paddingTop: 0 }}>
      <div className="tabbar">
        <div className="wrap">
          <div className="tabs" role="tablist" aria-label="Product domains">
            {TABS.map((id, i) => {
              const x = DOMAINS.find((z) => z.id === id);
              return (
                <button key={id} id={`tab-${id}`} role="tab" type="button" aria-selected={i === tab} aria-controls="domain-panel" tabIndex={i === tab ? 0 : -1} className={i === tab ? "tab on" : "tab"} onClick={() => pick(i)} onKeyDown={(e) => onKey(e, i)}>
                  {x ? x.name : "All domains"}
                  {x?.planned && <span className="badge">Planned</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 80 }}>
        <div id="domain-panel" role="tabpanel" aria-labelledby={`tab-${TABS[tab]}`}>
          {d && m ? (
            <div key={d.id} className="swap">
              <MotionScene className="dm" scene={domainScene(d.id)} label={`${d.name} — animated illustration`} />
              <div className="dhead">
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <span className="num">DOMAIN {tab + 1} OF {DOMAINS.length}{d.planned ? " · PLANNED" : ""}</span>
                  <h2 className="h-2">{d.name}</h2>
                  <p className="lead">{d.summary}</p>
                </div>
                <Link href={buyable ? (PRESELECT.includes(d.id) ? buyHref(d.id) : "/buy-now") : d.cta[1]} className={buyable ? "btn btn-g" : "btn btn-w"}>
                  {buyable ? `Buy ${d.name}` : "Discuss the roadmap"} <span className="arr" aria-hidden="true">→</span>
                </Link>
              </div>

              <div className={d.modules.length > 1 ? "mgrid" : "mgrid solo"}>
                {d.modules.length > 1 && (
                  <div className="mlist" role="tablist" aria-label={`${d.name} modules`} aria-orientation="vertical">
                    {d.modules.map((x, i) => (
                      <button key={x.name} type="button" role="tab" aria-selected={i === mi} className={i === mi ? "mbtn on" : "mbtn"} onClick={() => { setMod((p) => ({ ...p, [d.id]: i })); history.replaceState(null, "", `#${d.id}.${moduleKey(x.name)}`); }}>
                        <span><b>{x.name}</b><small>Module {i + 1} of {d.modules.length}</small></span>
                        <span aria-hidden="true">{i === mi ? "→" : ""}</span>
                      </button>
                    ))}
                  </div>
                )}
                <article className="mdetail swap" key={m.name}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
                    <span className="mono" style={{ color: "#C9541F" }}>{m.name.toUpperCase()}</span>
                    {m.planned && <span className="badge">Planned capability</span>}
                  </div>
                  <h3>{m.tagline}</h3>
                  <p className="small" style={{ fontSize: 16 }}>{m.description}</p>
                  <h4>Capabilities</h4>
                  <ul className="dl">{m.bullets.map((b) => <li key={b}><span>{b}</span></li>)}</ul>
                  <p className="wf"><b>Workflow — </b>{m.workflow}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
                    <Link href={`/products/${moduleSlug(m.name)}`} className="btn btn-g">Explore {m.name} <span className="arr" aria-hidden="true">→</span></Link>
                    <Link href="/contact" className="btn btn-w">{m.cta}</Link>
                  </div>
                </article>
              </div>
            </div>
          ) : (
            <div key="all" className="swap">
              <h2 className="h-2" style={{ marginBottom: 32 }}>All five domains <span className="gt">at a glance</span></h2>
              <div className="tbl" role="table" aria-label="Product domains overview">
                <div className="tr" role="row"><span role="columnheader">Domain</span><span role="columnheader">What it does</span><span role="columnheader">Modules</span></div>
                {DOMAINS.map((x, i) => (
                  <div className="tr" role="row" key={x.id}>
                    <b role="cell"><button type="button" className="tlink" onClick={() => pick(i)}>{x.name}</button>{x.planned && <span className="badge">Planned</span>}</b>
                    <span role="cell" className="c2">{x.summary}</span>
                    <span role="cell" className="c3">
                      {x.modules.map((y) => (
                        <Link key={y.name} href={`/products/${moduleSlug(y.name)}`} className="lnk mlnk">{y.name} →</Link>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
