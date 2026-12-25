"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Honors the visitor's reduced-motion setting for every animation below it. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Fades and lifts a block into place the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

type LineRevealProps = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  /** Animate as soon as the page loads instead of waiting for scroll. */
  onMount?: boolean;
};

/**
 * Heading whose lines rise out of a mask, one after another. The heading
 * itself is what gets watched for visibility: the lines start fully clipped,
 * so they could never report being in view on their own.
 */
export function LineReveal({ lines, as = "h2", className, delay = 0, onMount = false }: LineRevealProps) {
  const Tag = motion[as];
  const trigger = onMount
    ? { animate: "shown" as const }
    : { whileInView: "shown" as const, viewport: { once: true, margin: "0px 0px -8% 0px" } };
  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ delayChildren: delay, staggerChildren: 0.09 }}
    >
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            data-reveal
            className="block"
            variants={{ hidden: { y: "108%" }, shown: { y: 0 } }}
            transition={{ duration: 1.05, ease: EASE }}
          >
            {line}
          </motion.span>
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
