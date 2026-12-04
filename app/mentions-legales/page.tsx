import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.legal.title,
  description: t.legal.intro,
  robots: { index: false },
};

const h2 = "mt-14 mb-4 font-serif text-3xl font-light text-encre first:mt-0";

/**
 * Mentions légales (en français uniquement : c'est le texte qui fait foi).
 * Les informations variables (SIRET, hébergeur…) sont dans lib/site.ts.
 */
export default function LegalPage() {
  const { legal } = site;

  return (
    <>
      <PageHeader title={t.legal.title} intro={t.legal.intro} />

      <article className="mx-auto max-w-3xl px-6 text-lg leading-relaxed text-encre/80 [&_p]:mb-4">
        <h2 className={h2}>1. Éditeur du site</h2>
        <p>
          En vertu de l&apos;article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie
          numérique, il est précisé aux utilisateurs du site marcguyot.net l&apos;identité des différents intervenants
          dans le cadre de sa réalisation et de son suivi.
        </p>
        <p>
          <strong className="font-medium text-encre">Propriétaire et responsable de la publication :</strong> {legal.owner},
          artiste peintre. SIRET : {legal.siret}. {legal.city}.
          <br />
          <strong className="font-medium text-encre">Contact :</strong> via le{" "}
          <Link href="/contact" className="text-ocre underline-offset-4 hover:underline">
            formulaire de contact
          </Link>
          .
        </p>

        <h2 className={h2}>2. Hébergement</h2>
        <p>
          {legal.host.name}, {legal.host.address}.{" "}
          <a href={legal.host.url} target="_blank" rel="noopener noreferrer" className="text-ocre underline-offset-4 hover:underline">
            vercel.com
          </a>
        </p>

        <h2 className={h2}>3. Conditions d&apos;utilisation</h2>
        <p>
          L&apos;utilisation du site marcguyot.net implique l&apos;acceptation pleine et entière des présentes conditions
          d&apos;utilisation. Elles sont susceptibles d&apos;être modifiées ou complétées à tout moment ; les utilisateurs
          sont donc invités à les consulter régulièrement.
        </p>
        <p>
          Ce site est normalement accessible à tout moment. Une interruption pour raison de maintenance technique peut
          toutefois être décidée.
        </p>

        <h2 className={h2}>4. Propriété intellectuelle</h2>
        <p>
          Marc Guyot est propriétaire des droits de propriété intellectuelle ou détient les droits d&apos;usage sur tous
          les éléments accessibles sur le site, notamment les œuvres reproduites, textes, images et graphismes.
        </p>
        <p>
          Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du
          site, quel que soit le moyen ou le procédé utilisé, est interdite sauf autorisation écrite préalable de Marc
          Guyot. Toute exploitation non autorisée sera considérée comme constitutive d&apos;une contrefaçon et poursuivie
          conformément aux articles L.335-2 et suivants du Code de la propriété intellectuelle.
        </p>
        <p>
          <strong className="font-medium text-encre">Crédits photos :</strong> © Marc Guyot.
        </p>

        <h2 id="donnees" className={h2}>
          5. Données personnelles
        </h2>
        <p>
          Le formulaire de contact recueille votre nom, votre adresse e-mail, la référence d&apos;un tableau
          (facultative) et votre message. Ces informations servent uniquement à vous répondre : elles ne sont ni
          vendues, ni cédées, ni utilisées à des fins commerciales.
        </p>
        <p>
          Elles sont transmises par e-mail à Marc Guyot par l&apos;intermédiaire du service Web3Forms, qui en conserve
          une copie technique pendant 30 jours au maximum. Le site lui-même ne stocke aucune donnée.
        </p>
        <p>
          Conformément au Règlement général sur la protection des données (RGPD) et à la loi « Informatique et
          libertés », vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données, que
          vous pouvez exercer via le formulaire de contact. Vous pouvez également adresser une réclamation à la CNIL
          (cnil.fr).
        </p>

        <h2 className={h2}>6. Cookies</h2>
        <p>Ce site n&apos;utilise aucun cookie publicitaire, de suivi ou de mesure d&apos;audience.</p>
      </article>
    </>
  );
}
