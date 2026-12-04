import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.legal.title,
  description: t.legal.intro,
  robots: { index: false },
};

export default function LegalPage() {
  return (
    <>
      <PageHeader title={t.legal.title} intro={t.legal.intro} />
      {/* Le texte des mentions légales arrive à l'étape 6. */}
      <p className="text-center text-encre/50">{t.common.comingSoon}</p>
    </>
  );
}
