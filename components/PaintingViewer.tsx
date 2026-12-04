"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Painting } from "@/lib/paintings";

type Props = {
  painting: Painting;
  previousHref: string | null;
  nextHref: string | null;
  backHref: string;
  position: number;
  total: number;
  labels: { back: string; previous: string; next: string; interested: string; contact: string };
};

/**
 * Affichage d'un tableau en grand, avec navigation :
 * flèches à l'écran, flèches du clavier, glissement du doigt sur téléphone,
 * et touche Échap pour revenir à la galerie.
 */
export function PaintingViewer({ painting, previousHref, nextHref, backHref, position, total, labels }: Props) {
  const router = useRouter();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && previousHref) router.push(previousHref);
      if (e.key === "ArrowRight" && nextHref) router.push(nextHref);
      if (e.key === "Escape") router.push(backHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, previousHref, nextHref, backHref]);

  return (
    // Toute la page tient dans l'écran, sous la barre du haut (h-20 / md:h-24) : le tableau
    // prend la place restante et s'adapte, les informations restent toujours visibles.
    <div className="mx-auto flex h-[calc(100dvh-5rem)] max-w-7xl flex-col px-4 pb-4 pt-3 md:h-[calc(100dvh-6rem)] md:px-10 md:pb-8 md:pt-5">
      {/* Barre du haut : retour + position */}
      <div className="flex shrink-0 items-center justify-between text-xs uppercase tracking-[0.2em] text-encre/60">
        <Link href={backHref} className="py-2 transition-colors hover:text-ocre">
          ← {labels.back}
        </Link>
        <span aria-label={`${position} sur ${total}`}>
          {position} / {total}
        </span>
      </div>

      <figure className="mt-3 flex min-h-0 flex-1 flex-col gap-4 md:mt-5 lg:flex-row lg:gap-12">
        <div className="flex min-h-0 flex-1 items-center gap-4 md:gap-6">
          <NavArrow href={previousHref} label={labels.previous} direction="previous" />

          <motion.div
            className="relative h-full min-w-0 flex-1 touch-pan-y"
            initial={reduce ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragSnapToOrigin
            dragElastic={0.35}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80 && nextHref) router.push(nextHref);
              if (info.offset.x > 80 && previousHref) router.push(previousHref);
            }}
          >
            <Image
              src={painting.src}
              alt={`${painting.title}, ${painting.year}`}
              width={painting.width}
              height={painting.height}
              sizes="(max-width: 768px) 100vw, 80vw"
              quality={85}
              preload
              placeholder="blur"
              blurDataURL={painting.blurDataURL}
              draggable={false}
              // Centré dans l'espace disponible, sans jamais le dépasser, proportions conservées
              className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full select-none object-contain shadow-[0_2px_4px_rgba(42,36,32,0.08),0_24px_48px_-24px_rgba(42,36,32,0.35)]"
            />
          </motion.div>

          {/* Ordinateur : flèche suivante à droite du tableau, avant le panneau d'informations */}
          <NavArrow href={nextHref} label={labels.next} direction="next" />
        </div>

        {/* Informations : sous le tableau sur téléphone/tablette, à droite sur grand écran */}
        <div className="flex shrink-0 items-center gap-3 lg:w-72 lg:self-center">
          {/* Téléphone : flèches de part et d'autre des informations, à portée de pouce */}
          <NavArrow href={previousHref} label={labels.previous} direction="previous" mobile />
          <figcaption className="min-w-0 flex-1 text-center lg:text-left">
            <h1 className="font-serif text-2xl font-light leading-tight text-encre md:text-3xl lg:text-4xl">
              {painting.title}
            </h1>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-encre/55 lg:mt-3">{painting.year}</p>
            <p className="mt-1 text-sm text-encre/70 lg:mt-4">
              {[painting.technique, painting.format].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-2 text-sm text-encre/60 lg:mt-8">
              <span className="hidden sm:inline">{labels.interested} </span>
              <Link
                href={`/contact?tableau=${encodeURIComponent(`${painting.title} (${painting.year})`)}`}
                className="text-ocre underline-offset-4 hover:underline"
              >
                {labels.contact}
              </Link>
            </p>
          </figcaption>
          <NavArrow href={nextHref} label={labels.next} direction="next" mobile />
        </div>
      </figure>
    </div>
  );
}

function NavArrow({
  href,
  label,
  direction,
  mobile = false,
}: {
  href: string | null;
  label: string;
  direction: "previous" | "next";
  mobile?: boolean;
}) {
  const visibility = mobile ? "flex md:hidden" : "hidden md:flex";
  const base = `${visibility} h-12 w-12 shrink-0 items-center justify-center rounded-full border border-encre/15 text-encre`;
  const icon = (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden>
      <path d={direction === "previous" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );

  if (!href) {
    // Premier ou dernier tableau : flèche grisée, non cliquable
    return <span className={`${base} opacity-25`} aria-hidden>{icon}</span>;
  }
  return (
    <Link
      href={href}
      aria-label={label}
      className={`${base} transition-colors hover:border-ocre hover:bg-ocre hover:text-creme`}
    >
      {icon}
    </Link>
  );
}
