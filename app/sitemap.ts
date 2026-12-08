import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
