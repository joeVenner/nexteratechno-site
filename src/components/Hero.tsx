/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { CTA_CONTACT, CTA_OFFER, HERO } from "@/content/site";
import { AgentRun } from "./AgentRun";
import { ButtonLink } from "./ButtonLink";
import { RollingWord } from "./RollingWord";

/** Hero: generated dawn landscape, the brand promise, and a live agent run on the right. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-2 pt-[76px] sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[#cfd9dc]">
        <img
          src="/img/hero-dawn-2048.webp"
          srcSet="/img/hero-dawn-1200.webp 1200w, /img/hero-dawn-2048.webp 2048w"
          sizes="100vw"
          alt=""
          width={2048}
          height={1152}
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-[50%_80%]"
        />
        {/* Soft top wash keeps the headline at AAA contrast over the sky. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(245_247_247/0.55)_0%,rgb(245_247_247/0.15)_45%,transparent_70%)]"
        />

        <div className="grid min-h-[calc(100dvh-92px)] items-start gap-10 px-6 pb-10 pt-14 sm:px-10 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:pb-14 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="mb-6 font-mono text-[12px] uppercase tracking-[0.16em] text-teal-ink">{HERO.eyebrow}</p>
            <h1
              id="hero-title"
              className="text-[clamp(2.5rem,1.4rem+3.6vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink"
            >
              <span className="sr-only">L’IA qui travaille. Sous votre contrôle.</span>
              <span aria-hidden="true" className="block">
                {HERO.headlineStart} <RollingWord words={HERO.rollingWords} />
              </span>
              <span aria-hidden="true" className="block text-ink/55 lg:whitespace-nowrap">
                {HERO.headlineEnd}
              </span>
            </h1>
            <p className="mt-7 max-w-[40ch] text-pretty text-[18px] leading-relaxed text-ink-2">{HERO.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/#contact">{CTA_CONTACT}</ButtonLink>
              <ButtonLink href="/#offre" variant="ghost" icon="down">
                {CTA_OFFER}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <div className="mx-auto max-w-[460px]">
              <AgentRun />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
