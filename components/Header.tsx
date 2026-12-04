import { navigation, site } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { SiteHeader } from "./SiteHeader";

/** En-tête affiché en haut de toutes les pages (textes préparés côté serveur). */
export function Header() {
  const t = getDictionary();
  return (
    <SiteHeader
      name={site.name}
      tagline={t.site.tagline}
      items={navigation.map((item) => ({ href: item.href, label: t.nav[item.key] }))}
      labels={{ openMenu: t.nav.openMenu, closeMenu: t.nav.closeMenu }}
    />
  );
}
