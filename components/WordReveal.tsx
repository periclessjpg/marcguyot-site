"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

type Tag = "h1" | "h2" | "p" | "span";

const word: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Texte qui apparaît mot par mot, du flou au net, comme une touche de peinture qui se pose.
 * Le texte reste lisible par Google et les lecteurs d'écran.
 * Sans animation si le visiteur a demandé à réduire les animations.
 */
export function WordReveal({
  children,
  as = "p",
  className,
  delay = 0,
  stagger = 0.12,
}: {
  children: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = children.split(/\s+/).filter(Boolean);

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={children}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <motion.span variants={word} className="inline-block will-change-[filter,opacity,transform]">
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
