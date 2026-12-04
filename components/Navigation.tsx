"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type NavItem = { href: string; label: string };

type Props = {
  items: NavItem[];
  labels: { openMenu: string; closeMenu: string };
  /** true : posé sur l'image de l'accueil, textes en clair. */
  light?: boolean;
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Menu principal : liens en ligne sur ordinateur,
 * bouton « menu » qui ouvre un panneau plein écran sur téléphone.
 */
export function Navigation({ items, labels, light = false }: Props) {
  const pathname = usePathname();
  // On retient la page où le menu a été ouvert : il se ferme tout seul si l'on change de page.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  // Sur téléphone : bloque le défilement de la page et permet
  // de fermer le menu avec la touche Échap quand il est ouvert.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const idle = light ? "text-creme/85 hover:text-creme" : "text-encre/80 hover:text-ocre";
  const current = light ? "text-creme" : "text-ocre";
  const underline = light ? "bg-creme" : "bg-ocre";
  const burger = light && !open ? "bg-creme" : "bg-encre";

  return (
    <>
      {/* Ordinateur et tablette */}
      <nav aria-label="Menu principal" className="hidden md:block">
        <ul className="flex items-center gap-10">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-sm uppercase tracking-[0.18em] transition-colors duration-500 ${
                    active ? current : idle
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute inset-x-0 -bottom-0.5 h-px transition-colors duration-500 ${underline}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Téléphone : bouton menu */}
      <button
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? labels.closeMenu : labels.openMenu}
        className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
      >
        <span className="relative block h-3 w-6">
          <motion.span
            className={`absolute left-0 top-0 block h-px w-6 transition-colors ${burger}`}
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.span
            className={`absolute bottom-0 left-0 block h-px w-6 transition-colors ${burger}`}
            animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.25 }}
          />
        </span>
      </button>

      {/* Téléphone : panneau plein écran */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Menu principal"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-creme px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="space-y-6">
              {items.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.35, ease: "easeOut" }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenOn(null)}
                      aria-current={active ? "page" : undefined}
                      className={`font-serif text-4xl ${active ? "text-ocre" : "text-encre"}`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
