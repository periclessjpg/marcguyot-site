"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Fond de salle sombre et chaud (brun encre presque noir). */
const NUIT = "#15110e";

type Ambience = { src: string | null; color: string; accent: string };

/** Ambiance du tableau affiché précédemment : la nouvelle part de celle-ci, en fondu. */
let previous: Ambience = { src: null, color: NUIT, accent: NUIT };

/**
 * Le tableau lui-même, immense et très flouté, remplit tout l'écran : on baigne dans
 * ses couleurs (chaleur dorée d'une scène ensoleillée, fraîcheur bleue d'un étang…).
 * Un voile sombre et un assombrissement des bords gardent l'œuvre nette au premier plan.
 */
function Layer({ src, color, accent, breathe }: Ambience & { breathe: boolean }) {
  return (
    <div className="absolute inset-0" style={{ backgroundColor: `color-mix(in srgb, ${color} 30%, ${NUIT})` }}>
      {src && (
        <motion.div
          className="absolute -inset-[15%]"
          animate={breathe ? { scale: [1, 1.08, 1], rotate: [0, 1.5, 0] } : undefined}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="25vw"
            quality={75}
            className="object-cover blur-[70px] saturate-[2.1] brightness-110"
          />
        </motion.div>
      )}
      {/* Deux halos vifs qui dérivent lentement : la couleur principale et l'accent
          (ex. bleu de l'étang et rose des flamants), pour sentir l'ambiance du tableau */}
      <motion.div
        className="absolute inset-0 mix-blend-screen saturate-[1.8]"
        animate={breathe ? { x: ["0%", "4%", "0%"], y: ["0%", "-3%", "0%"] } : undefined}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: `radial-gradient(ellipse 45% 55% at 25% 40%, color-mix(in srgb, ${color} 60%, transparent), transparent 70%)`,
        }}
      />
      <motion.div
        className="absolute inset-0 saturate-[1.9]"
        animate={breathe ? { x: ["0%", "-4%", "0%"], y: ["0%", "4%", "0%"] } : undefined}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: `radial-gradient(ellipse 42% 52% at 78% 60%, color-mix(in srgb, ${accent} 62%, transparent), transparent 72%)`,
        }}
      />
      {/* Voile sombre et bords assombris : le tableau reste roi, les textes lisibles */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 85% 80% at 45% 50%, rgb(21 17 14 / 0.25), rgb(21 17 14 / 0.72)),
                       linear-gradient(rgb(21 17 14 / 0.12), rgb(21 17 14 / 0.12))`,
        }}
      />
    </div>
  );
}

/**
 * Ambiance de la page d'un tableau : on est plongé dans les couleurs de l'œuvre,
 * qui passent en fondu d'un tableau à l'autre.
 */
export function PaintingAmbience({ src, color, accent }: Ambience) {
  const reduce = useReducedMotion();
  // Ambiance de départ, figée à l'arrivée sur ce tableau
  const [from] = useState(() => previous);

  useEffect(() => {
    previous = { src, color, accent };
    // En quittant les pages de tableaux, la prochaine ambiance repartira du fond neutre
    return () => {
      window.setTimeout(() => {
        if (!document.querySelector("[data-painting-ambience]")) previous = { src: null, color: NUIT, accent: NUIT };
      }, 0);
    };
  }, [src, color, accent]);

  return (
    <div aria-hidden data-painting-ambience className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Layer {...from} breathe={false} />
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      >
        <Layer src={src} color={color} accent={accent} breathe={!reduce} />
      </motion.div>
    </div>
  );
}
