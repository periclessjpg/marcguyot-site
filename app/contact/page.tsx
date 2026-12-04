import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { SocialLinks } from "@/components/SocialLinks";
import { getDictionary } from "@/lib/i18n";
import { getPaintings } from "@/lib/paintings";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.contact.title,
  description: t.contact.intro,
};

export default async function ContactPage() {
  // Liste « Titre (Année) » proposée pendant la saisie de la référence du tableau
  const references = (await getPaintings()).map((p) => `${p.title} (${p.year})`);

  return (
    <>
      <PageHeader title={t.contact.title} intro={t.contact.intro} />

      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[2fr_1fr] md:gap-20 md:px-10">
        {/* Le formulaire lit l'adresse de la page (?tableau=…) : il s'affiche juste après le chargement */}
        <Suspense fallback={<div className="min-h-[32rem]" aria-hidden />}>
          <ContactForm labels={t.contact.form} references={references} />
        </Suspense>

        <aside className="space-y-10 md:border-l md:border-encre/10 md:pl-12">
          <div>
            <p className="font-serif text-2xl text-encre">Marc Guyot</p>
            <p className="mt-2 text-encre/60">{t.contact.workshop}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-encre/50">{t.contact.elsewhere}</p>
            <SocialLinks className="mt-4 flex-col" />
          </div>
        </aside>
      </div>
    </>
  );
}
