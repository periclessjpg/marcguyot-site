import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

/** Pied de page affiché en bas de toutes les pages. */
export function Footer() {
  const t = getDictionary();
  const socials = [
    { label: "Facebook", href: site.social.facebook },
    { label: "Instagram", href: site.social.instagram },
  ].filter((s) => s.href);

  return (
    <footer className="mt-24 border-t border-encre/10 bg-sable/60">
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

        {socials.length > 0 && (
          <ul className="space-y-2 text-sm md:text-right">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-encre/70 transition-colors hover:text-ocre"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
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
