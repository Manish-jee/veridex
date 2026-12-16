import type { Metadata } from "next";
import { pageMeta, SITE } from "./site";

/** Per-page metadata: title, description, canonical, Open Graph and Twitter card. */
export function pageMetadata(path: string): Metadata {
  const p = pageMeta(path);
  const title = path === "/" ? { absolute: `${SITE.name} — ${SITE.tagline}` } : p.title;
  const full = path === "/" ? `${SITE.name} — ${SITE.tagline}` : `${p.title} | ${SITE.name}`;
  return {
    title,
    description: p.description,
    alternates: { canonical: path },
    openGraph: { title: full, description: p.description, url: path, type: "website", siteName: SITE.name },
    twitter: { card: "summary_large_image", title: full, description: p.description },
  };
}
