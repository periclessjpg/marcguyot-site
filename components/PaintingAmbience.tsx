"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Fond de salle sombre et chaud (brun encre presque noir). */
const NUIT = "#15110e";

type Ambience = {
  /** Mini-version saturée du tableau (quelques pixels), agrandie en fond flou */
  image: string | null;
  color: string;
  accent: string;
};

/** Ambiance du tableau affiché précédemment : la nouvelle part de celle-ci, en fondu. */
let previous: Ambience = { image: null, color: NUIT, accent: NUIT };

/** Ravive une couleur (#rrggbb) : saturation renforcée, calculée une fois, sans filtre CSS. */
function vivid(hex: string, factor = 1.8) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return hex;
  let s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h /= 6;
  s = Math.min(1, s * factor);
  return `hsl(${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%)`;
}

/**
 * Le tableau lui-même, immense et flou, remplit tout l'écran : on baigne dans ses couleurs.
 * Tout est léger pour rester fluide : l'image floue est préparée à l'avance (quelques pixels
 * agrandis), et les animations ne déplacent que des calques (aucun filtre recalculé).
 */
function Layer({ image, color, accent, breathe }: Ambience & { breathe: boolean }) {
  const drift = (x: string, y: string, duration: number) =>
    breathe
      ? {
          animate: { x: ["0%", x, "0%"], y: ["0%", y, "0%"] },
          transition: { duration, repeat: Infinity, ease: "easeInOut" as const },
        }
      : {};

  return (
    <div className="absolute inset-0" style={{ backgroundColor: `color-mix(in srgb, ${color} 30%, ${NUIT})` }}>
      {image && (
        <motion.div
          className="absolute -inset-[12%] will-change-transform"
          {...(breathe
            ? {
                animate: { scale: [1, 1.07, 1] },
                transition: { duration: 24, repeat: Infinity, ease: "easeInOut" as const },
              }
            : {})}
          style={{ backgroundImage: `url("${image}")`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}
      {/* Deux halos qui dérivent lentement : la couleur principale et l'accent
          (ex. bleu de l'étang et rose des flamants) */}
      <motion.div
        className="absolute -inset-[8%] will-change-transform"
        {...drift("4%", "-3%", 18)}
        style={{
          background: `radial-gradient(ellipse 45% 55% at 25% 40%, color-mix(in srgb, ${vivid(color)} 45%, transparent), transparent 70%)`,
        }}
      />
      <motion.div
        className="absolute -inset-[8%] will-change-transform"
        {...drift("-4%", "4%", 22)}
        style={{
          background: `radial-gradient(ellipse 42% 52% at 76% 60%, color-mix(in srgb, ${vivid(accent, 1.9)} 62%, transparent), transparent 72%)`,
        }}
      />
      {/* Voile sombre et bords assombris : le tableau reste roi, les textes lisibles */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 85% 80% at 45% 50%, rgb(21 17 14 / 0.3), rgb(21 17 14 / 0.75))`,
        }}
      />
    </div>
  );
}

/**
 * Ambiance de la page d'un tableau : on est plongé dans les couleurs de l'œuvre,
 * qui passent en fondu d'un tableau à l'autre.
 */
export function PaintingAmbience({ image, color, accent }: Ambience) {
  const reduce = useReducedMotion();
  // Ambiance de départ, figée à l'arrivée sur ce tableau
  const [from] = useState(() => previous);

  useEffect(() => {
    previous = { image, color, accent };
    // En quittant les pages de tableaux, la prochaine ambiance repartira du fond neutre
    return () => {
      window.setTimeout(() => {
        if (!document.querySelector("[data-painting-ambience]")) previous = { image: null, color: NUIT, accent: NUIT };
      }, 0);
    };
  }, [image, color, accent]);

  return (
    <div aria-hidden data-painting-ambience className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* L'ancienne ambiance reste immobile sous la nouvelle pendant le fondu */}
      <Layer {...from} breathe={false} />
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      >
        <Layer image={image} color={color} accent={accent} breathe={!reduce} />
      </motion.div>
    </div>
  );
}
