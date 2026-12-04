"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import { motion } from "motion/react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Point touché ou cliqué sur le tableau (de 0 à 1) : l'agrandissement s'ouvre centré dessus. */
  focus: { x: number; y: number };
  onClose: () => void;
  labels: { close: string; hint: string };
};

/**
 * Agrandissement plein écran, en haute définition : on se déplace dans le tableau
 * en faisant glisser (doigt, molette ou barres de défilement) pour voir la matière de près.
 * Sur téléphone, on peut en plus zoomer à deux doigts.
 */
export function PaintingZoom({ src, alt, width, height, focus, onClose, labels }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Ouvre l'agrandissement centré sur le point touché
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollLeft = focus.x * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = focus.y * el.scrollHeight - el.clientHeight / 2;
  }, [focus]);

  // Échap pour fermer, page figée derrière, focus sur le bouton de fermeture
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 bg-encre"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div ref={scroller} className="h-full w-full overflow-auto overscroll-contain">
        {/* Au moins deux fois la largeur de l'écran, ou la taille réelle de la photo si elle est plus grande */}
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="200vw"
          quality={85}
          draggable={false}
          className="block h-auto max-w-none select-none"
          style={{ width: `max(200vw, ${width}px)` }}
        />
      </div>

      <p className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-encre/70 px-4 py-2 text-xs text-creme/80 backdrop-blur">
        {labels.hint}
      </p>
      <button
        ref={closeButton}
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-encre/70 text-2xl text-creme backdrop-blur transition-colors hover:bg-ocre"
      >
        ×
      </button>
    </motion.div>
  );
}
