"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  ["/", "Home"],
  ["/about", "About"],
  ["/products", "Products"],
  ["/solutions", "Solutions"],
  ["/industries", "Industries"],
  ["/contact", "Contact"],
] as const;

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="mm">
      <button
        type="button"
        className="mm-btn"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mm-panel"
        onClick={() => setOpen(!open)}
      >
        <span className={"mm-bars" + (open ? " is-open" : "")} />
      </button>
      <div id="mm-panel" className={"mm-panel" + (open ? " is-open" : "")} hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? "on" : ""} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="mm-cta">
          <Link href="/try-demo" className="mm-w">Try Demo</Link>
          <Link href="/buy-now" className="mm-g">Buy Now</Link>
        </div>
      </div>
    </div>
  );
}
