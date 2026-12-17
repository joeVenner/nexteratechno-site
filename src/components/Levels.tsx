"use client";

/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LEVELS, LEVELS_INTRO } from "@/content/site";
import { Heading } from "./Heading";
import Link from "next/link";

const AUTO_ADVANCE_MS = 6000;

/**
 * Three levels of autonomy as expanding cards (idea from freefall).
 * The active card grows and auto-advances so the reader sees the progression
 * answer, act, orchestrate. Hover or focus pauses it; reduced motion stops it.
 */
export function Levels() {
  const rootRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rootRef, { amount: 0.4 });
  const shouldReduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isAuto = isInView && !isPaused && !shouldReduce;

  useEffect(() => {
    if (!isAuto) return;
    const timer = window.setTimeout(() => setActiveIndex((i) => (i + 1) % LEVELS.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isAuto]);

  return (
    <section id="comprendre" aria-labelledby="comprendre-title" className="frame-joint">
      <div className="px-6 pb-12 pt-24 sm:px-10 lg:px-14">
        <Heading
          id="comprendre-title"
          eyebrow={LEVELS_INTRO.eyebrow}
          title={LEVELS_INTRO.title}
          accent={LEVELS_INTRO.titleAccent}
          intro={LEVELS_INTRO.intro}
        />
      </div>

      <div
        ref={rootRef}
        className="flex flex-col gap-3 px-3 pb-3 lg:flex-row"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        {LEVELS.map((level, i) => {
          const isActive = i === activeIndex;
          return (
            <article
              key={level.verb}
              onMouseEnter={() => setActiveIndex(i)}
              onFocusCapture={() => setActiveIndex(i)}
              className={`relative flex min-h-[460px] flex-col overflow-hidden rounded-[24px] bg-surface p-7 ring-1 transition-[flex-grow,box-shadow] duration-700 ease-[var(--ease-out-expo)] sm:p-8 lg:basis-0 ${
                isActive ? "shadow-[var(--shadow-lift)] ring-teal/30 lg:grow-[1.65]" : "ring-line lg:grow"
              }`}
            >
              {/* Progress bar: shows the auto-advance timer on the active card. */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-transparent" aria-hidden="true">
                {isActive && isAuto ? (
                  <motion.div
                    key={`bar-${activeIndex}`}
                    className="h-full origin-left bg-teal"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                  />
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-pressed={isActive}
                  className="font-mono text-[12px] text-muted after:absolute after:inset-0 after:content-[''] lg:after:hidden"
                >
                  {level.tag} · {level.title}
                </button>
              </div>

              <p
                className={`mt-3 text-[clamp(2.2rem,1.6rem+2vw,3.4rem)] font-semibold leading-none tracking-[-0.045em] transition-colors duration-500 ${
                  isActive ? "text-teal-deep" : "text-ink"
                }`}
              >
                {level.verb}
              </p>

              <img
                src={level.image}
                alt=""
                width={800}
                height={800}
                loading="lazy"
                className={`mx-auto my-2 w-auto transition-transform duration-700 ease-[var(--ease-out-expo)] ${
                  isActive ? "h-52 scale-100" : "h-40 scale-95"
                }`}
              />

              <div className="mt-auto">
                <p className="max-w-[46ch] text-[15px] leading-relaxed text-ink-2">{level.text}</p>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 max-lg:grid-rows-[1fr] max-lg:opacity-100"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-4 rounded-[14px] bg-panel px-4 py-3 text-[14px] text-ink">
                      <span className="text-muted">Exemple : </span>
                      {level.example}
                    </p>
                    <Link
                      href={level.href}
                      className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-teal-deep hover:text-teal-ink"
                    >
                      En savoir plus
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
