import type { MetadataRoute } from "next";
import { getPaintings } from "@/lib/paintings";
import { site } from "@/lib/site";

/** Plan du site pour Google (/sitemap.xml), avec l'image de chaque tableau. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paintings = await getPaintings();
  const pages = ["", "/galerie", "/artiste", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  return [
    ...pages,
    ...paintings.map((p) => ({
      url: `${site.url}/galerie/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [`${site.url}${p.src}`],
    })),
  ];
}
