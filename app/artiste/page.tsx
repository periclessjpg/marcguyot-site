import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.artist.title,
  description: t.artist.intro,
};

export default function ArtistPage() {
  return (
    <>
      <PageHeader title={t.artist.title} intro={t.artist.intro} />
      {/* La biographie complète arrive à l'étape 6. */}
      <p className="text-center text-encre/50">{t.common.comingSoon}</p>
    </>
  );
}
