"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

interface RollingWordProps {
  readonly words: readonly string[];
  readonly intervalMs?: number;
}

/**
 * Rolls through the autonomy verbs (travaille, répond, agit, orchestre).
 * Storytelling: the hero headline previews the three levels explained below.
 * Purely visual: the h1 carries the full tagline for screen readers.
 */
export function RollingWord({ words, intervalMs = 2600 }: RollingWordProps) {
  const shouldReduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduce || words.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), intervalMs);
    return () => window.clearInterval(timer);
  }, [shouldReduce, words.length, intervalMs]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    // clip-path (not overflow:hidden) clips the rolling words without moving the
    // inline-grid baseline, so the verb stays aligned with "L’IA qui".
    <span className="relative inline-grid align-baseline [clip-path:inset(-0.05em_-0.5em_-0.18em_-0.5em)]" aria-hidden="true">
      {/* Invisible sizer keeps the width stable so the line never reflows. */}
      <span className="invisible col-start-1 row-start-1">{longest}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 text-teal-deep"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
