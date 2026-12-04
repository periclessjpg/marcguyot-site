import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaintingViewer } from "@/components/PaintingViewer";
import { getDictionary } from "@/lib/i18n";
import { describe, getPainting, getPaintings } from "@/lib/paintings";

const t = getDictionary();

// Chaque page de tableau est entièrement préparée à l'avance : affichage instantané,
// et une adresse inexistante renvoie directement une vraie erreur 404.
export const ensureStatic = "navigation";

/** Nom réservé utilisé seulement quand la galerie est vide (exigence de Next.js). */
const EMPTY = "aucun-tableau";

// Crée à l'avance une page par tableau, au moment de la construction du site.
export async function generateStaticParams() {
  const paintings = await getPaintings();
  if (paintings.length === 0) return [{ slug: EMPTY }];
  return paintings.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/galerie/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPainting(slug);
  if (!data) return {};
  const { title, year, src } = data.painting;
  const description = t.gallery.paintingDescription(title, year, describe(data.painting));
  // Image de partage (Facebook, WhatsApp…) : version optimisée de 1200 px de large
  const shareImage = `/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`;

  return {
    title: `${title} (${year})`,
    description,
    alternates: { canonical: `/galerie/${slug}` },
    openGraph: {
      type: "article",
      title: `${title} (${year})`,
      description,
      url: `/galerie/${slug}`,
      images: [{ url: shareImage, alt: `${title}, ${year}` }],
    },
  };
}

export default async function PaintingPage({ params }: PageProps<"/galerie/[slug]">) {
  const { slug } = await params;
  const data = await getPainting(slug);
  if (!data) notFound();

  const { painting, previous, next, position, total } = data;

  return (
    <PaintingViewer
      key={painting.slug}
      painting={painting}
      neighbours={[previous, next].filter((n) => n !== null && n !== undefined).map((n) => ({ src: n.src, width: n.width, height: n.height }))}
      previousHref={previous ? `/galerie/${previous.slug}` : null}
      nextHref={next ? `/galerie/${next.slug}` : null}
      backHref={`/galerie#${painting.slug}`}
      position={position}
      total={total}
      labels={{
        back: t.gallery.back,
        previous: t.gallery.previous,
        next: t.gallery.next,
        interested: t.contact.aboutPainting,
        contact: t.contact.aboutPaintingLink,
        hintMouse: t.gallery.hintMouse,
        hintTouch: t.gallery.hintTouch,
        zoomHint: t.gallery.zoomHint,
        close: t.gallery.close,
      }}
    />
  );
}
