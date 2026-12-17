/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { ArrowUpRight, Compass, FileText, HardDrives, Cloud, Stack } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { OFFER } from "@/content/site";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import Link from "next/link";

interface CellProps {
  readonly href: string;
  readonly title: string;
  readonly text: string;
  readonly className?: string;
  readonly tone?: "ink" | "light";
  readonly children?: ReactNode;
}

/** One bento cell: the whole card links to the existing service page. */
function Cell({ href, title, text, className = "", tone = "ink", children }: CellProps) {
  const isLight = tone === "light";
  return (
    <Link
      href={href}
      className={`group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[24px] p-7 ring-1 transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-8 ${className}`}
    >
      {children}
      <div className="relative mt-auto flex items-end justify-between gap-6 pt-8">
        <div>
          <h3
            className={`text-[22px] font-semibold leading-tight tracking-[-0.025em] ${isLight ? "text-white" : "text-ink"}`}
          >
            {title}
          </h3>
          <p className={`mt-2 max-w-[40ch] text-[15px] leading-relaxed ${isLight ? "text-white/75" : "text-muted"}`}>
            {text}
          </p>
        </div>
        <ArrowUpRight
          size={20}
          weight="bold"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${isLight ? "text-white" : "text-ink"}`}
        />
      </div>
    </Link>
  );
}

/** "Une offre IA complète": six services as a 6-cell bento with varied surfaces. */
export function Offer() {
  const s = OFFER.services;
  const demo = OFFER.assistantDemo;
  return (
    <section id="offre" aria-labelledby="offre-title" className="frame-joint">
      <div className="px-6 pb-12 pt-24 sm:px-10 lg:px-14">
        <Heading id="offre-title" title={OFFER.title} accent={OFFER.titleAccent} intro={OFFER.intro} />
      </div>

      <div className="grid gap-3 px-3 pb-3 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Cell {...s.strategy} className="bg-teal-wash ring-teal/15">
            <Compass size={56} weight="thin" className="text-teal-deep" aria-hidden="true" />
          </Cell>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <Cell {...s.assistants} className="bg-surface ring-line">
            <div className="grid gap-2.5" aria-hidden="true">
              <p className="ml-auto max-w-[85%] rounded-[16px] rounded-br-[6px] bg-ink px-4 py-2.5 text-[14px] text-white">
                {demo.question}
              </p>
              <div className="max-w-[90%] rounded-[16px] rounded-bl-[6px] bg-panel px-4 py-3 text-[14px] text-ink">
                {demo.answer}
                <span className="mt-2 flex w-fit items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] text-teal-ink ring-1 ring-line">
                  <FileText size={12} weight="bold" />
                  {demo.source}
                </span>
              </div>
            </div>
          </Cell>
        </Reveal>

        <Reveal className="lg:col-span-4">
          <Cell {...s.agents} className="bg-surface ring-line">
            <img
              src="/img/obj/voxel-agent.webp"
              alt=""
              width={800}
              height={800}
              loading="lazy"
              className="-my-6 mx-auto h-44 w-auto transition-transform duration-700 group-hover:scale-105"
            />
          </Cell>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-4">
          <Cell {...s.agentic} tone="light" className="bg-navy ring-navy">
            <img
              src="/img/hero-dusk-1200.webp"
              alt=""
              width={1200}
              height={675}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[60%_70%] opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgb(10_24_40/0.75)_100%)]" />
            <Stack size={40} weight="thin" className="relative text-white/90" aria-hidden="true" />
          </Cell>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-4">
          <Cell {...s.deployment} className="bg-panel ring-line">
            <div aria-hidden="true" className="dot-grid absolute inset-0" />
            <div className="relative flex flex-wrap gap-2" aria-hidden="true">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] text-ink ring-1 ring-line">
                <HardDrives size={14} weight="bold" /> Local
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] text-ink ring-1 ring-line">
                <Cloud size={14} weight="bold" /> Cloud
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[13px] text-white">
                Hybride
              </span>
            </div>
          </Cell>
        </Reveal>

        <Reveal className="lg:col-span-12">
          <Link
            href={s.models.href}
            className="group grid items-center gap-8 rounded-[24px] bg-surface p-7 ring-1 ring-line transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] sm:p-8 md:grid-cols-12"
          >
            <div className="md:col-span-5">
              <h3 className="flex items-center gap-3 text-[22px] font-semibold tracking-[-0.025em] text-ink">
                {s.models.title}
                <ArrowUpRight size={20} weight="bold" aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.models.text}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
              <ModelGroup label="Open source" models={OFFER.openModels} />
              <ModelGroup label="Frontière" models={OFFER.frontierModels} isAccent />
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ModelGroup({ label, models, isAccent = false }: { readonly label: string; readonly models: readonly string[]; readonly isAccent?: boolean }) {
  return (
    <div className={`rounded-[14px] p-4 ${isAccent ? "bg-teal-wash" : "bg-panel"}`}>
      <p className="font-mono text-[12px] text-muted">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {models.map((model) => (
          <li key={model} className="rounded-full bg-white px-3 py-1 text-[14px] text-ink ring-1 ring-line">
            {model}
          </li>
        ))}
      </ul>
    </div>
  );
}
