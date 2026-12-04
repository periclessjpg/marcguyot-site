import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.gallery.title,
  description: t.gallery.intro,
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader title={t.gallery.title} intro={t.gallery.intro} />
      {/* La grille des tableaux arrive à l'étape 4. */}
      <p className="text-center text-encre/50">{t.common.comingSoon}</p>
    </>
  );
}
