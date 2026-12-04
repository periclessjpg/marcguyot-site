import type { NextConfig } from "next";
import paintingRedirects from "./content/redirections-tableaux.json";

/**
 * Redirections permanentes depuis les adresses de l'ancien site WordPress,
 * pour que les liens existants (Google, Facebook, favoris…) mènent à la bonne page
 * et que le référencement soit conservé.
 */
const oldSiteRedirects = [
  // Pages principales (français et anglais)
  { source: "/galerie-de-peinture-de-marc-guyot", destination: "/galerie" },
  { source: "/en/marc-guyot-painting-gallery", destination: "/galerie" },
  { source: "/lartiste-marc-guyot", destination: "/artiste" },
  { source: "/the-artist-2", destination: "/artiste" },
  { source: "/en/the-artist", destination: "/artiste" },
  { source: "/politique-de-cookies-ue", destination: "/mentions-legales" },
  { source: "/en/home", destination: "/" },
  { source: "/en", destination: "/" },

  // Chaque ancienne page de tableau → sa nouvelle page (liste dans content/redirections-tableaux.json)
  ...paintingRedirects,

  // Listes de tableaux (portfolio, années, mots-clés)
  { source: "/portfolio", destination: "/galerie" },
  { source: "/project", destination: "/galerie" },
  { source: "/en/project", destination: "/galerie" },
  { source: "/project/:path*", destination: "/galerie" },
  { source: "/en/project/:path*", destination: "/galerie" },
  { source: "/project_category/:year(\\d{4})", destination: "/galerie#annee-:year" },
  { source: "/project_category/:path*", destination: "/galerie" },
  { source: "/project_tag/:path*", destination: "/galerie" },

  // Actualités (article ArtBoxy, catégories, mots-clés) → page L'artiste
  { source: "/artboxy-diffuse-les-oeuvres-de-marc-guyot-a-linternational", destination: "/artiste" },
  { source: "/en/artboxy-distributes-marc-guyots-work-internationally", destination: "/artiste" },
  { source: "/peinture/:path*", destination: "/artiste" },
  { source: "/en/peinture/:path*", destination: "/artiste" },
  { source: "/tag/:path*", destination: "/artiste" },
  { source: "/en/tag/:path*", destination: "/artiste" },

  // Reste de l'ancienne version anglaise → accueil
  { source: "/en/:path*", destination: "/" },
].map((r) => ({ ...r, permanent: true }));

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 75 pour les vignettes de la galerie, 85 pour l'affichage en grand.
    qualities: [75, 85],
  },
  async redirects() {
    return oldSiteRedirects;
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
