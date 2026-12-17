import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { FaqItem } from "@/content/site";
import { Heading } from "./Heading";

interface FaqProps {
  readonly id: string;
  readonly title: string;
  readonly items: readonly FaqItem[];
}

/** FAQ as native <details>: accessible and works without JavaScript. */
export function Faq({ id, title, items }: FaqProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="frame-joint">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:px-10">
        <Heading id={`${id}-title`} title={title} align="center" />
        <div className="mt-12 grid gap-2">
          {items.map((item) => (
            <details key={item.q} className="group rounded-[24px] bg-surface ring-1 ring-line open:shadow-[var(--shadow-soft)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[17px] font-medium tracking-[-0.01em] text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-panel text-ink transition-transform duration-300 group-open:rotate-45">
                  <Plus size={14} weight="bold" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-6 pb-6 text-[15px] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
