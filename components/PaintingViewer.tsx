"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Painting } from "@/lib/paintings";
import { PaintingAmbience } from "./PaintingAmbience";
import { PaintingZoom } from "./PaintingZoom";

type Props = {
  painting: Painting;
  /** Tableaux précédent et suivant : préchargés pour un passage instantané */
  neighbours: Pick<Painting, "src" | "width" | "height">[];
  previousHref: string | null;
  nextHref: string | null;
  backHref: string;
  position: number;
  total: number;
  labels: {
    back: string;
    previous: string;
    next: string;
    interested: string;
    contact: string;
    hintMouse: string;
    hintTouch: string;
    zoomHint: string;
    close: string;
  };
};

/** Loupe : diamètre (px) et grossissement */
const LENS = 220;
const ZOOM = 2.6;


/**
 * Affichage d'un tableau en grand, avec navigation :
 * flèches à l'écran, flèches du clavier, glissement du doigt sur téléphone,
 * et touche Échap pour revenir à la galerie.
 */
export function PaintingViewer({ painting, neighbours, previousHref, nextHref, backHref, position, total, labels }: Props) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const pressed = useRef<{ x: number; y: number } | null>(null);
  const lens = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [zoomed, setZoomed] = useState(false);
  const closeZoom = useCallback(() => setZoomed(false), []);
  const alt = `${painting.title}, ${painting.year}`;

  // Version haute définition, utilisée par la loupe
  const hiRes = `/_next/image?url=${encodeURIComponent(painting.src)}&w=3840&q=85`;

  function hideLens() {
    cancelAnimationFrame(frame.current);
    if (lens.current) lens.current.style.opacity = "0";
  }

  /**
   * Loupe (souris uniquement) : suit le pointeur et montre la matière grossie.
   * Elle est déplacée directement, au rythme de l'écran, sans redessiner la page.
   */
  function moveLens(e: PointerEvent<HTMLImageElement>) {
    if (e.pointerType !== "mouse" || pressed.current || !stage.current) return hideLens();
    const imgBox = e.currentTarget.getBoundingClientRect();
    const box = stage.current.getBoundingClientRect();
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = lens.current;
      if (!el) return;
      const px = clientX - imgBox.left;
      const py = clientY - imgBox.top;
      // La version haute définition n'est téléchargée qu'au premier survol
      if (!el.style.backgroundImage) el.style.backgroundImage = `url("${hiRes}")`;
      el.style.opacity = "1";
      el.style.transform = `translate3d(${clientX - box.left - LENS / 2}px, ${clientY - box.top - LENS / 2}px, 0)`;
      el.style.backgroundSize = `${imgBox.width * ZOOM}px ${imgBox.height * ZOOM}px`;
      el.style.backgroundPosition = `${-(px * ZOOM - LENS / 2)}px ${-(py * ZOOM - LENS / 2)}px`;
    });
  }

  /** Un clic ou un toucher (sans glisser) affiche le tableau en grand, en entier. */
  function release(e: PointerEvent<HTMLImageElement>) {
    const start = pressed.current;
    pressed.current = null;
    if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) return;
    hideLens();
    setZoomed(true);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Agrandissement ouvert : c'est lui qui gère le clavier
      if (zoomed) return;
      if (e.key === "ArrowLeft" && previousHref) router.push(previousHref);
      if (e.key === "ArrowRight" && nextHref) router.push(nextHref);
      if (e.key === "Escape") router.push(backHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, previousHref, nextHref, backHref, zoomed]);

  // Pages voisines préparées à l'avance (aussi pour les flèches du clavier et le glissement)
  useEffect(() => {
    if (previousHref) router.prefetch(previousHref);
    if (nextHref) router.prefetch(nextHref);
  }, [router, previousHref, nextHref]);

  return (
    <>
    <PaintingAmbience image={painting.ambienceDataURL} color={painting.color} accent={painting.accent} />
    {/* Toute la page tient dans l'écran, sous la barre du haut (h-20 / md:h-24) : le tableau
        prend la place restante et s'adapte, les informations restent toujours visibles. */}
    <div className="mx-auto flex h-[calc(100dvh-5rem)] max-w-7xl flex-col px-4 pb-4 pt-3 md:h-[calc(100dvh-6rem)] md:px-10 md:pb-8 md:pt-5">
      {/* Barre du haut : retour + position */}
      <div className="flex shrink-0 items-center justify-between text-xs uppercase tracking-[0.2em] text-creme/60">
        <Link href={backHref} className="py-2 transition-colors hover:text-ocre-clair">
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
            ref={stage}
            className="relative h-full min-w-0 flex-1 touch-pan-y"
            initial={reduce ? false : { opacity: 0.35, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
              alt={alt}
              width={painting.width}
              height={painting.height}
              sizes="(max-width: 768px) 100vw, 80vw"
              quality={85}
              preload
              placeholder="blur"
              blurDataURL={painting.blurDataURL}
              draggable={false}
              onPointerDown={(e) => {
                pressed.current = { x: e.clientX, y: e.clientY };
                hideLens();
              }}
              onPointerUp={release}
              onPointerMove={moveLens}
              onPointerLeave={hideLens}
              // Centré dans l'espace disponible, sans jamais le dépasser, proportions conservées
              className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full cursor-zoom-in select-none object-contain shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] pointer-fine:cursor-none"
            />

            {/* Loupe sur la matière (cachée tant que la souris n'est pas sur le tableau) */}
            <div
              ref={lens}
              aria-hidden
              data-protected
              className="pointer-events-none absolute left-0 top-0 z-10 rounded-full border-2 border-creme/90 opacity-0 shadow-[0_10px_30px_-6px_rgb(0_0_0/0.6)] transition-opacity duration-150 will-change-transform"
              style={{
                width: LENS,
                height: LENS,
                backgroundColor: painting.color,
                backgroundRepeat: "no-repeat",
              }}
            />

            {/* Tableaux voisins chargés discrètement à l'avance, à la même taille :
                le passage au suivant ou au précédent est alors instantané */}
            {neighbours.map((n) => (
              <Image
                key={n.src}
                src={n.src}
                alt=""
                aria-hidden
                width={n.width}
                height={n.height}
                sizes="(max-width: 768px) 100vw, 80vw"
                quality={85}
                loading="eager"
                fetchPriority="low"
                className="pointer-events-none invisible absolute h-px w-px"
              />
            ))}
          </motion.div>

          {/* Ordinateur : flèche suivante à droite du tableau, avant le panneau d'informations */}
          <NavArrow href={nextHref} label={labels.next} direction="next" />
        </div>

        {/* Informations : sous le tableau sur téléphone/tablette, à droite sur grand écran */}
        <div className="flex shrink-0 items-center gap-3 lg:w-72 lg:self-center">
          {/* Téléphone : flèches de part et d'autre des informations, à portée de pouce */}
          <NavArrow href={previousHref} label={labels.previous} direction="previous" mobile />
          <figcaption className="min-w-0 flex-1 text-center lg:text-left">
            <h1 className="font-serif text-2xl font-light leading-tight text-creme md:text-3xl lg:text-4xl">
              {painting.title}
            </h1>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-creme/55 lg:mt-3">{painting.year}</p>
            <p className="mt-1 text-sm text-creme/75 lg:mt-4">
              {[painting.technique, painting.format].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-2 text-sm text-creme/60 lg:mt-8">
              <span className="hidden sm:inline">{labels.interested} </span>
              <Link
                href={`/contact?tableau=${encodeURIComponent(`${painting.title} (${painting.year})`)}`}
                className="text-ocre-clair underline-offset-4 hover:underline"
              >
                {labels.contact}
              </Link>
            </p>
            <p className="mt-2 hidden text-xs text-creme/40 lg:mt-6 lg:block pointer-coarse:lg:hidden">{labels.hintMouse}</p>
            <p className="mt-1 hidden text-xs text-creme/40 pointer-coarse:block">{labels.hintTouch}</p>
          </figcaption>
          <NavArrow href={nextHref} label={labels.next} direction="next" mobile />
        </div>
      </figure>
    </div>

    <AnimatePresence>
      {zoomed && (
        <PaintingZoom
          key="zoom"
          src={painting.src}
          alt={alt}
          width={painting.width}
          height={painting.height}
          blurDataURL={painting.blurDataURL}
          onClose={closeZoom}
          labels={{ close: labels.close, hint: labels.zoomHint }}
        />
      )}
    </AnimatePresence>
    </>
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
  const base = `${visibility} h-12 w-12 shrink-0 items-center justify-center rounded-full border border-creme/20 text-creme`;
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
