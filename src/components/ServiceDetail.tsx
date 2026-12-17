/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { ArrowLeft, ArrowUpRight, CheckCircle, Sparkle } from "@phosphor-icons/react/dist/ssr";
import type { Service } from "@/content/services";
import { SERVICES } from "@/content/services";
import { CTA_CONTACT } from "@/content/site";
import { ButtonLink } from "./ButtonLink";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import Link from "next/link";

interface ServiceProps {
  readonly service: Service;
}

/** Service hero: same dawn stage as the home page, with the service's 3D object floating on the right. */
export function ServiceHero({ service }: ServiceProps) {
  return (
    <section aria-labelledby="service-title" className="px-2 pt-[76px] sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[#cfd9dc]">
        <img
          src="/img/hero-dawn-2048.webp"
          srcSet="/img/hero-dawn-1200.webp 1200w, /img/hero-dawn-2048.webp 2048w"
          sizes="100vw"
          alt=""
          width={2048}
          height={1152}
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-[50%_85%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(245_247_247/0.7)_0%,rgb(245_247_247/0.3)_55%,transparent_85%)]"
        />
        <div className="grid items-center gap-8 px-6 pb-12 pt-10 sm:px-10 lg:grid-cols-12 lg:px-14 lg:pb-16 lg:pt-14">
          <div className="lg:col-span-7">
            <nav aria-label="Fil d’Ariane" className="mb-7">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-teal-ink">
                <li>
                  <Link href="/#offre" className="inline-flex items-center gap-1.5 hover:text-ink">
                    <ArrowLeft size={12} weight="bold" aria-hidden="true" />
                    Offre
                  </Link>
                </li>
                <li aria-hidden="true" className="text-ink/30">/</li>
                <li aria-current="page">{service.eyebrow}</li>
              </ol>
            </nav>
            <h1
              id="service-title"
              className="text-balance text-[clamp(2.3rem,1.5rem+2.8vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink"
            >
              {service.title}
            </h1>
            <p className="mt-6 max-w-[48ch] text-pretty text-[18px] leading-relaxed text-ink-2">{service.sub}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/#contact">{CTA_CONTACT}</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={service.visual}
              alt=""
              width={800}
              height={800}
              className="mx-auto h-auto w-full max-w-[420px] drop-shadow-[0_30px_40px_rgb(13_110_127/0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Lead paragraph on the left, "Pour vous si..." checklist on the right. */
export function ServiceIntro({ service }: ServiceProps) {
  return (
    <section aria-label="Présentation" className="mt-3">
      <div className="grid gap-10 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-14">
        <Reveal className="lg:col-span-7">
          <p className="text-pretty text-[clamp(1.3rem,1.1rem+0.7vw,1.7rem)] font-medium leading-[1.45] tracking-[-0.015em] text-ink">
            {service.intro}
          </p>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="rounded-[24px] bg-teal-wash p-7 ring-1 ring-teal/15 sm:p-8">
            <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">Pour vous si…</h2>
            <ul className="mt-5 grid gap-4">
              {service.forYou.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
                  <CheckCircle size={20} weight="duotone" className="mt-0.5 shrink-0 text-teal-deep" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** "Ce que nous faisons": four steps as an asymmetric 2x2 grid with a running counter. */
export function ServiceSteps({ service }: ServiceProps) {
  return (
    <section aria-labelledby="steps-title" className="frame-joint">
      <div className="px-6 pb-10 pt-20 sm:px-10 lg:px-14">
        <Heading id="steps-title" title="Ce que nous faisons." accent="Étape par étape." />
      </div>
      <ol className="grid gap-3 px-3 pb-3 md:grid-cols-2">
        {service.steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={(i % 2) * 0.06}>
            <div
              className={`flex h-full min-h-[220px] flex-col justify-between gap-8 rounded-[24px] p-7 ring-1 sm:p-8 ${
                i === 0 ? "bg-ink text-white ring-ink" : "bg-surface ring-line"
              }`}
            >
              <span
                aria-hidden="true"
                className={`font-mono text-[13px] tabular-nums ${i === 0 ? "text-[#8fd3de]" : "text-teal-deep"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={`text-[24px] font-semibold tracking-[-0.025em] ${i === 0 ? "text-white" : "text-ink"}`}>
                  {step.title}
                </h3>
                <p className={`mt-2 max-w-[48ch] text-[15px] leading-relaxed ${i === 0 ? "text-white/70" : "text-muted"}`}>
                  {step.text}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** Deliverables checklist next to the illustrative example on the dusk landscape. */
export function ServiceOutcome({ service }: ServiceProps) {
  return (
    <section aria-label="Livrables et exemple" className="frame-joint">
      <div className="grid gap-3 p-3 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <div className="h-full rounded-[24px] bg-surface p-7 ring-1 ring-line sm:p-10">
            <h2 className="text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] font-semibold tracking-[-0.035em] text-ink">Ce que vous obtenez</h2>
            <ul className="mt-8 grid gap-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-[14px] bg-canvas px-4 py-3.5 text-[15px] text-ink">
                  <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-6">
          <figure className="relative isolate flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[24px] bg-navy p-7 text-white sm:p-10">
            <img
              src="/img/hero-dusk-1200.webp"
              alt=""
              width={1200}
              height={675}
              loading="lazy"
              className="absolute inset-0 -z-10 size-full object-cover object-bottom opacity-90"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_24_40/0.2),rgb(10_24_40/0.85))]" />
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[12px] text-[#8fd3de] ring-1 ring-white/15 backdrop-blur">
              <Sparkle size={12} weight="fill" aria-hidden="true" />
              Exemple type
            </p>
            <blockquote className="mt-5">
              <p className="text-[clamp(1.4rem,1.1rem+1vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">{service.example.title}</p>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-white/75">{service.example.text}</p>
            </blockquote>
            <figcaption className="mt-6 text-[12.5px] text-white/50">Scénario illustratif.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/** "Le reste de l'offre": the five other services as thumbnail cards. */
export function OtherServices({ service }: ServiceProps) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  return (
    <section aria-labelledby="others-title" className="frame-joint">
      <div className="px-6 pb-10 pt-20 sm:px-10 lg:px-14">
        <Heading id="others-title" title="Le reste de l’offre" size="sm" />
      </div>
      <ul className="grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-3 overflow-x-auto px-3 pb-3 sm:auto-cols-[45%] lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible">
        {others.map((other) => (
          <li key={other.slug} className="snap-start">
            <Link
              href={`/offre/${other.slug}/`}
              className="group flex h-full flex-col rounded-[24px] bg-surface p-5 ring-1 ring-line transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
            >
              <img
                src={other.visual}
                alt=""
                width={800}
                height={800}
                loading="lazy"
                className="mx-auto h-32 w-auto transition-transform duration-700 group-hover:scale-105"
              />
              <span className="mt-4 flex items-start justify-between gap-3 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                {other.name}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="mt-1 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Closing call to action, pointing to the contact form on the home page. */
export function ServiceCta() {
  return (
    <section aria-labelledby="cta-title" className="frame-joint p-3">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-navy px-6 py-16 text-center text-white sm:px-10 lg:py-24">
        <img
          src="/img/hero-dusk-2048.webp"
          srcSet="/img/hero-dusk-1200.webp 1200w, /img/hero-dusk-2048.webp 2048w"
          sizes="100vw"
          alt=""
          width={2048}
          height={1152}
          loading="lazy"
          className="absolute inset-0 -z-10 size-full object-cover object-bottom"
        />
        <h2 id="cta-title" className="mx-auto max-w-3xl text-balance text-[clamp(2.1rem,1.5rem+2.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          Parlons de <span className="text-[#8fd3de]">votre projet IA.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/75">
          Décrivez votre besoin en quelques lignes. Nous revenons vers vous pour fixer un premier échange.
        </p>
        <div className="mt-9 flex justify-center">
          <ButtonLink href="/#contact" variant="light">{CTA_CONTACT}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
