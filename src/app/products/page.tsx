import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import "@/styles/products.css";
import { DOMAINS, FAQ, SHARED } from "@/lib/products";
import ProductExplorer from "@/components/ProductExplorer";
import { ProductsHeader, ProductsFooter, MotionScripts } from "@/components/ProductsChrome";

export const metadata: Metadata = pageMetadata("/products");

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="vx pg-products">
        <ProductsHeader />
        <section className="mesh">
          <div className="blob blob-a" aria-hidden="true" />
          <div className="blob blob-b" aria-hidden="true" />
                    <div className="wrap" style={{position: 'relative', paddingTop: 80, paddingBottom: 80}}>
            <div className="hero-grid">
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 28}}>
              <span className="pill in"><span className="dot" />VeriDex Products</span>
              <h1 className="h-xl in d1">Connected products for the <span className="gt">insurance lifecycle.</span></h1>
              <p className="lead in d2">Explore a domain-based product portfolio designed around the work of insurance. From broker submissions and underwriting to billing, claims, and legal operations, VeriDex connects business capabilities through shared services, APIs, and data.</p>
              <div className="in d3" style={{display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center'}}>
                <Link href="/buy-now" className="btn btn-g">Buy Now <span className="arr" aria-hidden="true">→</span></Link>
                <Link href="/contact" className="btn btn-w">Discuss Your Product Needs</Link>
                <a href="#domains" className="lnk" style={{fontWeight: 700}}>Explore Product Domains ↓</a>
              </div>
              <p className="small in d4" style={{maxWidth: '62ch'}}>Product scope and availability vary by capability. Contact VeriDex to discuss your requirements and the current roadmap.</p>
            </div>
            <div className="hero-scene in d3"><div className="vxm" data-scene="ecosystem" role="img" aria-label="Connected insurance domains — animated illustration" /></div>
            </div>
          </div>
        </section>
        <main>
          <ProductExplorer />

          <section id="platform" className="sec">
            <div className="wrap">
              <div className="head rv">
                <span className="mono" style={{color: '#C9541F'}}>SHARED PLATFORM</span>
                <h2 className="h-2">Shared capabilities that <span className="gt">connect the portfolio.</span></h2>
                <p className="lead">The VeriDex architecture combines domain-focused applications with shared services for identity, workflow, documents, communications, integration, intelligence, and analytics. These common capabilities are designed to help information and work move across product boundaries.</p>
              </div>
              <div className="caps">
                {SHARED.map(([t, s]) => (
                  <div className="cap rv" key={t}><h3>{t}</h3><p>{s}</p></div>
                ))}
              </div>
            </div>
          </section>

          <section id="architecture" className="sec tint">
            <div className="wrap">
              <div className="g2" style={{display: 'grid', gridTemplateColumns: 'minmax(0,0.9fr) minmax(0,1.1fr)', gap: 64, alignItems: 'center'}}>
                <div className="rv" style={{display: 'flex', flexDirection: 'column', gap: 20}}>
                  <span className="mono" style={{color: '#C9541F'}}>ARCHITECTURE</span>
                  <h2 className="h-2">Connected data. <span className="gt">Clear business ownership.</span></h2>
                  <p className="lead">Our architecture organizes operational information around insurance business domains and connects them through APIs and events. ACORD-aligned data exchange provides a common direction for integration, while shared services support consistent capabilities across the portfolio.</p>
                  <p className="small">The data platform design brings streaming and batch information into a Microsoft Fabric foundation, with lakehouse, warehouse, and Power BI components supporting cross-product reporting and analysis.</p>
                  <p className="small" style={{fontStyle: 'italic'}}>The architecture illustrates the product direction. Implementation choices and supported capabilities are defined for each engagement.</p>
                </div>
                <div className="stack rv" role="img" aria-label="Layered architecture: product domains, integration layer, shared services and data platform">
                  <div className="layer tintl">
                    <div className="domrow">
                      {DOMAINS.map((d) => (
                        <div key={d.id}><b>{d.name}</b>{d.planned ? 'Planned' : d.modulesLabel}</div>
                      ))}
                    </div>
                  </div>
                  <div className="layer dark"><b>APIs, schema handling, integration services and event bus</b></div>
                  <div className="layer"><b>Shared services</b><small>Identity, workflow, documents, communications, rules, AI</small></div>
                  <div className="layer"><b>Data platform</b><small>Streaming and batch ingestion, lakehouse, warehouse, reporting</small></div>
                </div>
              </div>
            </div>
          </section>

          <section id="faq" className="sec">
            <div className="wrap" style={{maxWidth: 900}}>
              <div className="head rv" style={{marginBottom: 40}}>
                <h2 className="h-2">Frequently asked <span className="gt">questions</span></h2>
              </div>
              {FAQ.map(([q, a]) => (
                <details key={q} className="rv"><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </section>

          <section className="sec" style={{paddingTop: 0}}>
            <div className="wrap">
              <div className="gpanel rv" style={{padding: '80px 64px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
                <div className="ring" aria-hidden="true" style={{width: 520, height: 520, right: '-160px', top: '-220px'}} />
                <div className="ring" aria-hidden="true" style={{width: 360, height: 360, left: '-120px', bottom: '-180px'}} />
                <span className="mono" style={{color: '#FBE3D4', position: 'relative'}}>GET STARTED</span>
                <h2 className="h-l" style={{position: 'relative', maxWidth: 820}}>Start with the workflow you want to improve.</h2>
                <p style={{position: 'relative', margin: 0, fontSize: 19, color: '#FBE3D4', maxWidth: '56ch'}}>Tell us how your teams work today and where information or process gaps slow them down. We can discuss the product capabilities and delivery approach that fit your priorities.</p>
                <div style={{position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center'}}>
                  <Link href="/contact" className="btn btn-ww">Talk to VeriDex <span className="arr" aria-hidden="true">→</span></Link>
                  <Link href="/buy-now" className="btn btn-ow">Buy Now</Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <ProductsFooter />
        <MotionScripts />
      </div>
    </>
  );
}
