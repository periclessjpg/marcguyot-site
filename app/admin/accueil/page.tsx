import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroEditor } from "@/components/admin/HeroEditor";
import { autoHeroPaintings, fileName, savedHeroFiles } from "@/lib/hero";
import { getPaintings } from "@/lib/paintings";

export const metadata: Metadata = {
  title: "Choisir les tableaux de l'accueil",
  robots: { index: false, follow: false },
};

/**
 * Éditeur visuel des tableaux du grand écran d'accueil.
 * Disponible UNIQUEMENT sur ton ordinateur (npm run dev) : en ligne, page introuvable.
 */
export default async function HeroEditorPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  const paintings = (await getPaintings()).map((p) => ({
    file: fileName(p),
    title: p.title,
    year: p.year,
    src: p.src,
    blurDataURL: p.blurDataURL,
    ratio: p.width / p.height,
  }));

  return (
    <HeroEditor
      paintings={paintings}
      saved={savedHeroFiles.map((f) => f.normalize("NFC"))}
      automatic={autoHeroPaintings(await getPaintings()).map(fileName)}
    />
  );
}
