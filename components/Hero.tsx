"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { WordReveal } from "./WordReveal";

export type HeroSlide = { src: string; alt: string; blurDataURL: string; href: string; caption: string };

type Props = {
  slides: HeroSlide[];
  name: string;
  tagline: string;
  intro: string;
  cta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  scrollLabel: string;
  scrollTarget: string;
};

/** Temps d'affichage de chaque tableau, et durée du fondu enchaîné (en secondes). */
const SLIDE_DURATION = 7;
const FADE = 1.8;

/**
 * Grand écran d'accueil : les tableaux défilent en plein écran avec un travelling lent
 * et un fondu enchaîné, sous un voile chaud qui rend le texte lisible.
 * L'image descend un peu plus lentement que la page quand on fait défiler (parallaxe).
 */
export function Hero({ slides, name, tagline, intro, cta, secondaryCta, scrollLabel, scrollTarget }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Nombre de changements depuis l'arrivée sur la page (le tableau affiché en découle).
  const [tick, setTick] = useState(0);
  const count = slides.length;
  const index = count ? tick % count : 0;
  /** Moment où le tableau n° i est apparu pour la dernière fois : sert à relancer son travelling. */
  const lastShown = (i: number) => tick - ((((tick - i) % count) + count) % count);

  // Passe au tableau suivant toutes les SLIDE_DURATION secondes.
  useEffect(() => {
    if (count < 2 || reduce) return;
    const timer = window.setInterval(() => setTick((t) => t + 1), SLIDE_DURATION * 1000);
    return () => window.clearInterval(timer);
  }, [count, reduce]);

  // Parallaxe
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 0]);

  const current = slides[index];

  return (
    <section ref={ref} aria-label={name} className="relative h-[100svh] min-h-[34rem] overflow-hidden bg-encre">
      {/* Les tableaux */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <div
                key={slide.src}
                className="absolute inset-0 transition-opacity ease-in-out"
                style={{ opacity: active ? 1 : 0, transitionDuration: `${FADE}s` }}
                aria-hidden={!active}
              >
                <div
                  className="absolute inset-0 will-change-transform"
                  style={
                    {
                      "--travel-x": i % 2 === 0 ? "2%" : "-2%",
                      // Le travelling dure tout l'affichage, fondu de sortie compris.
                      animation: reduce ? "none" : `hero-travel ${SLIDE_DURATION + FADE}s linear forwards`,
                    } as CSSProperties
                  }
                  // Nouvelle clé à chaque apparition : le travelling repart de zéro,
                  // tandis que le tableau qui s'efface termine le sien sans à-coup.
                  key={lastShown(i)}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    preload={i === 0}
                    sizes="100vw"
                    quality={85}
                    placeholder="blur"
                    blurDataURL={slide.blurDataURL}
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Voile chaud : haut légèrement assombri (menu), bas plus sombre (texte) */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(42_36_32/0.45)_0%,rgb(42_36_32/0.05)_28%,rgb(42_36_32/0.15)_55%,rgb(42_36_32/0.78)_100%)]"
      />

      {/* Texte */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-14 md:px-10 md:pb-20"
      >
        <WordReveal as="p" delay={0.4} className="text-xs uppercase tracking-[0.35em] text-creme/80">
          {tagline}
        </WordReveal>
        {/* Signature du peintre à la place du nom : elle se dévoile de gauche à droite,
            comme tracée à la main. Le nom reste lisible par Google et les lecteurs d'écran. */}
        <h1 className="mt-3">
          <span className="sr-only">{name}</span>
          <motion.span
            className="block w-fit"
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)", opacity: 0.6 }}
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            transition={{ delay: 0.8, duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
          >
            <Image
              src="/signature.webp"
              alt=""
              width={600}
              height={327}
              preload
              className="-ml-2 h-auto w-64 drop-shadow-[0_2px_12px_rgb(42_36_32/0.5)] sm:w-80 md:-ml-4 md:w-[30rem]"
            />
          </motion.span>
        </h1>
        <WordReveal
          as="p"
          delay={2.2}
          stagger={0.04}
          className="mt-6 max-w-xl text-lg leading-relaxed text-creme/85 md:text-xl"
        >
          {intro}
        </WordReveal>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href={cta.href}
            className="bg-creme px-8 py-4 text-center text-sm uppercase tracking-[0.2em] text-encre transition-colors hover:bg-ocre hover:text-creme"
          >
            {cta.label}
          </Link>
          <Link
            href={secondaryCta.href}
            className="border border-creme/50 px-8 py-4 text-center text-sm uppercase tracking-[0.2em] text-creme transition-colors hover:border-creme hover:bg-creme/10"
          >
            {secondaryCta.label}
          </Link>
        </motion.div>

        {/* Bas de l'écran : titre du tableau affiché + invitation à descendre */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 1.2 }}
          className="mt-12 flex items-end justify-between gap-6 md:mt-16"
        >
          <a
            href={`#${scrollTarget}`}
            className="group flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-creme/70 transition-colors hover:text-creme"
          >
            <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-creme/20">
              <span className="absolute inset-0 bg-creme motion-safe:animate-[scroll-line_2.4s_ease-in-out_infinite]" />
            </span>
            {scrollLabel}
          </a>
          {current && (
            <Link
              href={current.href}
              key={current.href}
              className="hidden text-right text-sm text-creme/70 transition-colors hover:text-creme sm:block"
            >
              <motion.span
                className="font-serif text-lg italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: FADE }}
              >
                {current.caption}
              </motion.span>
            </Link>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
