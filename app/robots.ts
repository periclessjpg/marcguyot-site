import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Règles pour les robots des moteurs de recherche (/robots.txt). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
