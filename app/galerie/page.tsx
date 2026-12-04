import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { getPaintings } from "@/lib/paintings";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.gallery.title,
  description: t.gallery.intro,
};

export default async function GalleryPage() {
  const paintings = await getPaintings();

  return (
    <>
      <PageHeader title={t.gallery.title} intro={t.gallery.intro} />
      {paintings.length > 0 ? (
        <GalleryGrid paintings={paintings} />
      ) : (
        <p className="text-center text-encre/50">{t.gallery.empty}</p>
      )}
    </>
  );
}
