"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { EXPERTISE, EXPERTISE_INTRO } from "@/content/site";
import { Heading } from "./Heading";

/**
 * Eight engineering building blocks as a tabbed viewer inside the one dark
 * "ink panel" of the page body. Replaces the old dense 8-card grid.
 */
export function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduce = useReducedMotion();
  const baseId = useId();
  const active = EXPERTISE[activeIndex];
  if (!active) return null;

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="frame-joint p-3">
      <div className="relative overflow-hidden rounded-[32px] bg-navy px-6 py-16 text-white sm:px-10 lg:px-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(41_147_165/0.28),transparent_65%)]"
        />
        <Heading id="expertise-title" tone="dark" title={EXPERTISE_INTRO.title} accent={EXPERTISE_INTRO.titleAccent} intro={EXPERTISE_INTRO.intro} />

        <div className="relative mt-12 grid gap-6 lg:grid-cols-12">
          <div role="tablist" aria-orientation="vertical" aria-label="Domaines d’expertise" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
            {EXPERTISE.map((block, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={block.title}
                  id={`${baseId}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel`}
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-left text-[15px] transition-colors lg:rounded-[14px] lg:px-5 lg:py-3.5 ${
                    isActive ? "text-white" : "text-white/55 hover:text-white/85"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={`${baseId}-bg`}
                      className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10 lg:rounded-[14px]"
                      transition={shouldReduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative whitespace-nowrap">{block.title}</span>
                </button>
              );
            })}
          </div>

          <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${activeIndex}`} className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.title}
                initial={shouldReduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-[24px] bg-white/[0.04] p-7 ring-1 ring-white/10 sm:p-9"
              >
                <h3 className="text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-[-0.035em]">{active.title}</h3>
                <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-white/70">{active.text}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-white/[0.06] px-3 py-1.5 font-mono text-[12px] text-[#9fd8e1] ring-1 ring-white/10">
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
