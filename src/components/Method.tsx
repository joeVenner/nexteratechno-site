"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { METHOD, METHOD_INTRO } from "@/content/site";
import { Heading } from "./Heading";

/**
 * Four-step method on a line that fills as the reader scrolls (storytelling:
 * short deliveries, one after the other). Static and fully filled under reduced motion.
 */
export function Method() {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [reachedCount, setReachedCount] = useState(shouldReduce ? METHOD.length : 1);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(METHOD.length, 1 + Math.floor(value * METHOD.length));
    if (next !== reachedCount) setReachedCount(next);
  });

  const shownReached = shouldReduce ? METHOD.length : reachedCount;

  return (
    <section id="approche" aria-labelledby="approche-title" className="frame-joint">
      <div className="px-6 pb-14 pt-24 sm:px-10 lg:px-14">
        <Heading id="approche-title" title={METHOD_INTRO.title} accent={METHOD_INTRO.titleAccent} intro={METHOD_INTRO.intro} />
      </div>

      <div ref={trackRef} className="relative px-6 pb-24 sm:px-10 lg:px-14">
        {/* Track: horizontal on desktop, vertical on mobile. */}
        <div aria-hidden="true" className="absolute left-[calc(1.5rem+11px)] top-0 h-[calc(100%-6rem)] w-px bg-line sm:left-[calc(2.5rem+11px)] lg:left-14 lg:right-14 lg:top-[11px] lg:h-px lg:w-auto">
          {/* Two fills: vertical track on mobile, horizontal on desktop, each scaled along its length only. */}
          <motion.div className="size-full origin-top bg-teal lg:hidden" style={shouldReduce ? undefined : { scaleY: progress }} />
          <motion.div className="hidden size-full origin-left bg-teal lg:block" style={shouldReduce ? undefined : { scaleX: progress }} />
        </div>

        <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
          {METHOD.map((step, i) => {
            const isReached = i < shownReached;
            return (
              <li key={step.verb} className="relative pl-12 lg:pl-0 lg:pt-14">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 flex size-[23px] items-center justify-center rounded-full ring-1 transition-colors duration-500 ${
                    isReached ? "bg-teal ring-teal" : "bg-canvas ring-line-strong"
                  }`}
                >
                  <span className={`size-2 rounded-full transition-colors duration-500 ${isReached ? "bg-white" : "bg-line-strong"}`} />
                </span>
                <h3
                  className={`text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] font-semibold tracking-[-0.035em] transition-colors duration-500 ${
                    isReached ? "text-ink" : "text-ink/35"
                  }`}
                >
                  {step.verb}
                </h3>
                <p className="mt-1 text-[15px] font-medium text-teal-deep">{step.subtitle}</p>
                <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-muted">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
