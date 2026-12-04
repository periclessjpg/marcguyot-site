"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Navigation } from "./Navigation";

type Props = {
  name: string;
  tagline: string;
  items: { href: string; label: string }[];
  labels: { openMenu: string; closeMenu: string };
};

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}
/** Hauteur de la barre du haut (h-20 / md:h-24), en pixels. */
const HEADER_HEIGHT = 96;

/**
 * true quand la barre doit prendre son fond crème :
 * - accueil : seulement une fois le grand tableau dépassé (sinon une bande claire
 *   viendrait barrer l'image dès le premier coup de molette) ;
 * - autres pages : dès quelques pixels de défilement.
 */
function useScrolled(isHome: boolean) {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > (isHome ? window.innerHeight - HEADER_HEIGHT : 24),
    () => false,
  );
}

/**
 * Barre du haut.
 * - Accueil : posée sur la grande image, transparente avec un texte clair,
 *   puis fond crème dès qu'on fait défiler.
 * - Autres pages : fond crème, toujours visible en haut.
 */
export function SiteHeader({ name, tagline, items, labels }: Props) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Page d'un tableau : fond sombre de « salle de musée », la barre se fond dedans
  const isPainting = pathname.startsWith("/galerie/");
  const scrolled = useScrolled(isHome);
  const overImage = (isHome && !scrolled) || isPainting;

  return (
    <header
      className={`${isHome ? "fixed" : "sticky"} inset-x-0 top-0 z-30 transition-[background-color,border-color,backdrop-filter] duration-700 ${
        isPainting
          ? "border-b border-creme/5 bg-[#15110e]/40 backdrop-blur-md"
          : overImage
            ? "border-b border-transparent bg-transparent [text-shadow:0_1px_14px_rgb(42_36_32/0.45)]"
            : "border-b border-encre/5 bg-creme/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:h-24 md:px-10">
        <Link href="/" className="group flex flex-col leading-none">
          <span
            className={`font-serif text-2xl tracking-wide transition-colors duration-700 md:text-3xl ${
              overImage ? "text-creme" : "text-encre"
            }`}
          >
            {name}
          </span>
          <span
            className={`mt-1 text-[0.65rem] uppercase tracking-[0.3em] transition-colors duration-700 group-hover:text-ocre ${
              overImage ? "text-creme/75" : "text-encre/55"
            }`}
          >
            {tagline}
          </span>
        </Link>
        <Navigation items={items} labels={labels} light={overImage} />
      </div>
    </header>
  );
}
