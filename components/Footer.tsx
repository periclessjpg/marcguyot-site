import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { SocialLinks } from "./SocialLinks";

/** Pied de page affiché en bas de toutes les pages. */
export function Footer() {
  const t = getDictionary();

  return (
    // Fond opaque (sable à 60 % sur crème) : reste identique au-dessus du fond sombre des pages tableau
    <footer className="mt-24 border-t border-encre/10 bg-[color-mix(in_srgb,var(--color-sable)_60%,var(--color-creme))]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-2xl text-encre">{site.name}</p>
          <p className="mt-2 text-sm text-encre/60">{t.footer.location}</p>
        </div>

        <nav aria-label="Pied de page">
          <ul className="space-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-encre/70 transition-colors hover:text-ocre">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/mentions-legales" className="text-encre/70 transition-colors hover:text-ocre">
                {t.nav.legal}
              </Link>
            </li>
          </ul>
        </nav>

        <SocialLinks className="flex-col md:items-end" />
      </div>
      <p className="border-t border-encre/5 px-6 py-5 text-center text-xs text-encre/50">
        © <CurrentYear /> {site.name}. {t.footer.rights}
      </p>
    </footer>
  );
}

/** L'année en cours, calculée à la construction du site puis mise en cache. */
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
