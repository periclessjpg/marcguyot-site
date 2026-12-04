import Link from "next/link";
import { navigation, site } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { Navigation } from "./Navigation";

/** En-tête affiché en haut de toutes les pages. */
export function Header() {
  const t = getDictionary();
  const items = navigation.map((item) => ({
    href: item.href,
    label: t.nav[item.key],
  }));

  return (
    <header className="sticky top-0 z-30 border-b border-encre/5 bg-creme/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:h-24 md:px-10">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-wide text-encre md:text-3xl">
            {site.name}
          </span>
          <span className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] text-encre/55 transition-colors group-hover:text-ocre">
            {t.site.tagline}
          </span>
        </Link>
        <Navigation
          items={items}
          labels={{ openMenu: t.nav.openMenu, closeMenu: t.nav.closeMenu }}
        />
      </div>
    </header>
  );
}
