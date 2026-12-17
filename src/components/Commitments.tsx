/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { ArrowUpRight, Compass, Database, HandPalm, Scales } from "@phosphor-icons/react/dist/ssr";
import { COMMITMENTS, COMMITMENTS_INTRO, type Commitment } from "@/content/site";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";

const ICONS: Record<Commitment["icon"], typeof Database> = {
  database: Database,
  hand: HandPalm,
  scales: Scales,
  compass: Compass,
};

/** Trust section: sticky statement on the left, four commitments on the right. */
export function Commitments() {
  return (
    <section id="engagements" aria-labelledby="engagements-title" className="frame-joint">
      <div className="grid gap-12 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Heading id="engagements-title" title={COMMITMENTS_INTRO.title} intro={COMMITMENTS_INTRO.intro} />
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Cadres de conformité pris en compte">
              {COMMITMENTS_INTRO.frameworks.map((framework) => (
                <li key={framework} className="rounded-full bg-surface px-3.5 py-1.5 font-mono text-[12px] text-ink-2 ring-1 ring-line">
                  {framework}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14px] text-muted">
              {COMMITMENTS_INTRO.partnerLabel} :{" "}
              <a
                href={COMMITMENTS_INTRO.partnerHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-teal-deep underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
              >
                {COMMITMENTS_INTRO.partnerName}
                <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
            </p>
            <img
              src="/img/obj/layers.webp"
              alt=""
              width={800}
              height={800}
              loading="lazy"
              className="mt-6 h-48 w-auto max-lg:hidden"
            />
          </div>
        </div>

        <ul className="grid gap-3 lg:col-span-7">
          {COMMITMENTS.map((commitment, i) => {
            const Icon = ICONS[commitment.icon];
            return (
              <Reveal as="li" key={commitment.title} delay={i * 0.05}>
                <div className="flex gap-5 rounded-[24px] bg-surface p-7 ring-1 ring-line sm:p-8">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-teal-wash text-teal-deep">
                    <Icon size={22} weight="duotone" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{commitment.title}</h3>
                    <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-muted">{commitment.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
