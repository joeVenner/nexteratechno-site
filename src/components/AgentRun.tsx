"use client";

import { Check, CircleNotch, HandPalm, Lightning } from "@phosphor-icons/react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { RUN_DEMO, type RunStep } from "@/content/site";

const HOLD_AFTER_DONE_MS = 2800;

type StepStatus = "done" | "active" | "waiting" | "todo";

function statusOf(stepIndex: number, activeIndex: number, steps: readonly RunStep[]): StepStatus {
  if (stepIndex < activeIndex) return "done";
  if (stepIndex > activeIndex) return "todo";
  return steps[stepIndex]?.needsApproval ? "waiting" : "active";
}

/** Formats milliseconds the French way: 1400 -> "1,4 s". */
function formatSeconds(ms: number): string {
  return `${(ms / 1000).toFixed(1).replace(".", ",")} s`;
}

/**
 * Scripted, illustrative run of an AI agent (a real component, not a video).
 * Storytelling: shows "Sous votre contrôle" in action, the agent stops and
 * waits for a human before acting. Visitors can approve it themselves.
 * Pauses offscreen; shows the finished run statically under reduced motion.
 */
export function AgentRun() {
  const steps = RUN_DEMO.steps;
  const rootRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rootRef, { amount: 0.3 });
  const shouldReduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const isFinished = activeIndex >= steps.length;
  const currentStep = steps[activeIndex];

  const advance = useCallback(() => setActiveIndex((i) => i + 1), []);

  useEffect(() => {
    // The approval step never advances on its own: only the visitor's click validates it.
    if (shouldReduce || !isInView || currentStep?.needsApproval) return;
    const delay = isFinished ? HOLD_AFTER_DONE_MS : (currentStep?.ms ?? 1000);
    const timer = window.setTimeout(() => (isFinished ? setActiveIndex(0) : advance()), delay);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isFinished, currentStep, isInView, shouldReduce, advance]);

  const shownIndex = shouldReduce ? steps.length : activeIndex;
  const elapsedMs = steps.slice(0, Math.min(shownIndex, steps.length)).reduce((sum, s) => sum + s.ms, 0);

  return (
    <figure ref={rootRef} className="w-full">
      <div className="glass overflow-hidden rounded-[24px] bg-white/80 shadow-[var(--shadow-lift)] ring-1 ring-white/70 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-7 items-center justify-center rounded-[9px] bg-teal-wash text-teal-deep">
              <Lightning size={15} weight="fill" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-medium text-ink">{RUN_DEMO.title}</span>
          </div>
          <span className="font-mono text-[12px] tabular-nums text-muted" aria-hidden="true">
            {formatSeconds(elapsedMs)}
          </span>
        </div>

        <ol className="grid gap-1 p-3" aria-label="Étapes de l’agent">
          {steps.map((step, i) => {
            const status = statusOf(i, shownIndex, steps);
            return (
              <li
                key={step.label}
                className={`flex items-center gap-3 rounded-[14px] px-3 py-2.5 transition-colors duration-500 ${
                  status === "waiting" ? "bg-teal-wash/80" : status === "active" ? "bg-panel/80" : ""
                }`}
              >
                <StepIcon status={status} />
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-[14px] transition-colors duration-500 ${
                      status === "todo" ? "text-muted/60" : "text-ink"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className={`truncate text-[12px] ${status === "todo" ? "text-muted/50" : "text-muted"}`}>
                    {status === "waiting" ? "À vous de valider" : step.detail}
                  </p>
                </div>
                {status === "waiting" ? (
                  <button
                    type="button"
                    onClick={advance}
                    className="pulse-ring inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[13px] font-medium text-white active:translate-y-px"
                  >
                    <HandPalm size={14} weight="bold" aria-hidden="true" />
                    Valider
                  </button>
                ) : status === "done" ? (
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">{formatSeconds(step.ms)}</span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="glass mt-3 w-fit rounded-full bg-white/75 px-3.5 py-1.5 text-[12.5px] text-ink-2 ring-1 ring-white/60 backdrop-blur">{RUN_DEMO.caption}</figcaption>
    </figure>
  );
}

function StepIcon({ status }: { readonly status: StepStatus }) {
  if (status === "done") {
    return (
      <motion.span
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-teal text-white"
      >
        <Check size={13} weight="bold" aria-label="Terminé" />
      </motion.span>
    );
  }
  if (status === "active") {
    return (
      <span className="inline-flex size-6 shrink-0 items-center justify-center text-teal-deep">
        <CircleNotch size={18} weight="bold" className="animate-spin" aria-label="En cours" />
      </span>
    );
  }
  if (status === "waiting") {
    return (
      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-teal-deep ring-1 ring-teal/40">
        <HandPalm size={13} weight="bold" aria-label="En attente de validation" />
      </span>
    );
  }
  return <span className="size-6 shrink-0 rounded-full ring-1 ring-inset ring-line-strong" aria-hidden="true" />;
}
