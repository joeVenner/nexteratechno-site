/* eslint-disable @next/next/no-img-element -- static SVG logos from Simple Icons */
import { ArrowUpRight, ChartLineUp, ShieldCheck, ShuffleAngular } from "@phosphor-icons/react/dist/ssr";
import { DOORS, TOOL_LOGOS, VALUES } from "@/content/site";
import { Reveal } from "./Reveal";
import Link from "next/link";

const VALUE_ICONS = [ChartLineUp, ShieldCheck, ShuffleAngular] as const;

/**
 * Directly under the hero: the three promises, a two-door entry
 * (idea from ayautomate) and the one marquee on the page, for tools.
 */
export function Proof() {
  return (
    <section aria-label="Nos promesses" className="mt-3">
      <div className="grid md:grid-cols-3">
        {VALUES.map((value, i) => {
          const Icon = VALUE_ICONS[i] ?? ChartLineUp;
          return (
            <Reveal
              key={value.title}
              delay={i * 0.08}
              className="flex gap-4 border-line px-6 py-8 sm:px-10 max-md:border-b md:border-r md:last:border-r-0"
            >
              <Icon size={22} weight="duotone" className="mt-0.5 shrink-0 text-teal-deep" aria-hidden="true" />
              <div>
                <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-ink">{value.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{value.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="frame-joint grid gap-3 p-3 md:grid-cols-2">
        {DOORS.map((door, i) => (
          <Reveal key={door.title} delay={i * 0.08}>
            <Link
              href={door.href}
              className={`group flex h-full flex-col justify-between gap-8 rounded-[24px] p-7 ring-1 transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-9 ${
                i === 0 ? "bg-surface ring-line" : "bg-teal-wash ring-teal/20"
              }`}
            >
              <p className="text-[15px] text-muted">{door.question}</p>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <h3 className="text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                    {door.title}
                  </h3>
                  <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-ink-2">{door.text}</p>
                </div>
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="frame-joint overflow-hidden py-9">
        <p className="mb-6 text-center text-[14px] text-muted">Les modèles et les outils que nous intégrons</p>
        <div className="relative [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max items-center gap-14 pr-14 motion-safe:animate-marquee hover:[animation-play-state:paused]">
            {[...TOOL_LOGOS, ...TOOL_LOGOS].map((logo, i) => (
              <li key={`${logo.slug}-${i}`} aria-hidden={i >= TOOL_LOGOS.length ? "true" : undefined}>
                <img
                  src={`/logos/${logo.slug}.svg`}
                  alt={i >= TOOL_LOGOS.length ? "" : logo.name}
                  width={28}
                  height={28}
                  loading="lazy"
                  className="h-7 w-auto opacity-55 transition-opacity hover:opacity-90"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
