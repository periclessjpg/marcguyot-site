"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const CREME = "#faf6ef";

/** Couleur du tableau affiché précédemment : la nouvelle ambiance part de celle-ci. */
let previousColor = CREME;

/** Fond de page : crème très légèrement teinté, avec un halo de la couleur du tableau. */
const ambience = (color: string) =>
  `radial-gradient(ellipse 70% 60% at 42% 48%, color-mix(in srgb, ${color} 26%, transparent), transparent 70%),
   color-mix(in srgb, ${color} 10%, ${CREME})`;

/**
 * Ambiance de la page d'un tableau : le fond prend discrètement la couleur dominante
 * de l'œuvre, et passe en fondu d'un tableau à l'autre.
 */
export function PaintingAmbience({ color }: { color: string }) {
  const reduce = useReducedMotion();
  // Couleur de départ, figée à l'arrivée sur ce tableau
  const [from] = useState(() => previousColor);

  useEffect(() => {
    previousColor = color;
    // En quittant les pages de tableaux, la prochaine ambiance repartira du crème
    return () => {
      window.setTimeout(() => {
        if (!document.querySelector("[data-painting-ambience]")) previousColor = CREME;
      }, 0);
    };
  }, [color]);

  return (
    <div aria-hidden data-painting-ambience className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0" style={{ background: ambience(from) }} />
      <motion.div
        className="absolute inset-0"
        style={{ background: ambience(color) }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
    </div>
  );
}
