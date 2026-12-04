"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL: string;
  onClose: () => void;
  labels: { close: string; hint: string };
};

/**
 * Le tableau en plein écran, en entier : il prend toute la place disponible
 * (sans être coupé) pour être vu dans son ensemble. Un clic, un toucher,
 * la croix ou la touche Échap le referment.
 */
export function PaintingZoom({ src, alt, width, height, blurDataURL, onClose, labels }: Props) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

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
      className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-[#0d0a08]/95 p-3 backdrop-blur-md pb-14 md:p-8 md:pb-14"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        className="relative h-full w-full"
        initial={reduce ? false : { scale: 0.94, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="100vw"
          quality={85}
          placeholder="blur"
          blurDataURL={blurDataURL}
          draggable={false}
          className="absolute inset-0 m-auto h-auto max-h-full w-auto max-w-full select-none object-contain shadow-[0_30px_90px_-20px_rgb(0_0_0/0.8)]"
        />
      </motion.div>

      <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-2 text-xs text-creme/75 backdrop-blur">
        {labels.hint}
      </p>
      <button
        ref={closeButton}
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-2xl text-creme backdrop-blur transition-colors hover:bg-ocre"
      >
        ×
      </button>
    </motion.div>
  );
}
