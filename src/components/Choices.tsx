"use client";

import { ArrowUpRight, ArrowsLeftRight } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { CHOICES_INTRO, COMPARISONS } from "@/content/site";
import { Heading } from "./Heading";
import Link from "next/link";

/** Two decisions (where the AI runs, which model) as a tabbed comparison plus the hybrid answer. */
export function Choices() {
  const [activeId, setActiveId] = useState(COMPARISONS[0]?.id ?? "");
  const shouldReduce = useReducedMotion();
  const baseId = useId();
  const active = COMPARISONS.find((c) => c.id === activeId) ?? COMPARISONS[0];
  if (!active) return null;

  return (
    <section aria-labelledby="choix-title" className="frame-joint">
      <div className="grid gap-10 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-4">
          <Heading id="choix-title" size="sm" title={CHOICES_INTRO.title} accent={CHOICES_INTRO.titleAccent} intro={CHOICES_INTRO.intro} />
          <div className="mt-10 rounded-[24px] bg-teal-wash p-6 ring-1 ring-teal/15">
            <ArrowsLeftRight size={24} weight="duotone" className="text-teal-deep" aria-hidden="true" />
            <p className="mt-4 text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink">{CHOICES_INTRO.hybridTitle}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{CHOICES_INTRO.hybridText}</p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div role="tablist" aria-label="Comparaisons" className="inline-flex rounded-full bg-panel p-1 ring-1 ring-line">
            {COMPARISONS.map((comparison) => {
              const isActive = comparison.id === active.id;
              return (
                <button
                  key={comparison.id}
                  id={`${baseId}-tab-${comparison.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel`}
                  onClick={() => setActiveId(comparison.id)}
                  className={`relative h-10 rounded-full px-5 text-[14px] font-medium transition-colors ${isActive ? "text-white" : "text-ink-2 hover:text-ink"}`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={`${baseId}-pill`}
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={shouldReduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{comparison.tab}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            className="mt-6 overflow-hidden rounded-[24px] bg-surface ring-1 ring-line"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={shouldReduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">{active.tab}</caption>
                  <thead>
                    <tr className="border-b border-line">
                      <th scope="col" className="w-[24%] px-6 py-5 font-normal max-sm:hidden"><span className="sr-only">Critère</span></th>
                      <th scope="col" className="px-6 py-5 text-[17px] font-semibold tracking-[-0.015em] text-ink">{active.leftTitle}</th>
                      <th scope="col" className="bg-teal-wash/60 px-6 py-5 text-[17px] font-semibold tracking-[-0.015em] text-ink">{active.rightTitle}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.rows.map((row, i) => (
                      <tr key={row.label} className={i % 2 === 1 ? "bg-canvas/70" : ""}>
                        <th scope="row" className="px-6 py-4 align-top font-mono text-[12px] font-normal uppercase tracking-[0.08em] text-muted max-sm:hidden">
                          {row.label}
                        </th>
                        <td className="px-6 py-4 align-top leading-relaxed text-ink-2">
                          <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-muted sm:hidden">{row.label}</span>
                          {row.left}
                        </td>
                        <td className="bg-teal-wash/40 px-6 py-4 align-top leading-relaxed text-ink-2">
                          <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-muted sm:hidden">{row.label}</span>
                          {row.right}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            </AnimatePresence>
          </div>
          <Link href={active.href} className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-teal-deep hover:text-teal-ink">
            En savoir plus
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
