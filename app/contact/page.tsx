import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.contact.title,
  description: t.contact.intro,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title={t.contact.title} intro={t.contact.intro} />
      {/* Le formulaire de contact arrive à l'étape 6. */}
      <p className="text-center text-encre/50">{t.common.comingSoon}</p>
    </>
  );
}
