import type { MetadataRoute } from "next";
import { PAGES, SITE } from "@/lib/site";
import { MODULES } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map((p) => ({
    url: `${SITE.url}${p.path === "/" ? "" : p.path}`,
    lastModified: new Date(),
    changeFrequency: (p.path === "/" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: p.priority,
  }));
  const modules = MODULES.map((m) => ({ url: `${SITE.url}/products/${m.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...pages, ...modules];
}
