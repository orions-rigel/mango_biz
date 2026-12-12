import type { MetadataRoute } from "next";
import { navItems, site } from "@/content/site";

export const dynamic = "force-static"; // required for static export

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map((item) => ({
    // site.url may include a sub-path (e.g. /browser), so join by string, not new URL().
    url: `${site.url}${item.href === "/" ? "/" : `${item.href}/`}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
