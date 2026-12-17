import type { ReactNode } from "react";
import type { LegalPage } from "@/content/legal";
import { LEGAL_PAGES } from "@/content/legal";
import Link from "next/link";

// E-mail addresses and the CNDP site in the verbatim legal text become links.
const LINK_PATTERN = /([\w.+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+|www\.cndp\.ma)/gi;

export function toAnchorId(heading: string): string {
  return heading
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Splits a paragraph and wraps e-mails / the CNDP URL in links. Pure and static: input is build-time content. */
export function linkify(text: string): ReactNode[] {
  return text.split(LINK_PATTERN).map((part, i) => {
    if (i % 2 === 0) return part;
    const isEmail = part.includes("@");
    return (
      <a
        key={`${part}-${i}`}
        href={isEmail ? `mailto:${part}` : `https://${part}`}
        {...(isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        className="font-medium text-teal-deep underline decoration-teal/30 underline-offset-4 hover:decoration-teal"
      >
        {part}
      </a>
    );
  });
}

/** Legal page: title band, sticky table of contents, readable column, links to the sibling pages. */
export function LegalArticle({ page }: { readonly page: LegalPage }) {
  const siblings = LEGAL_PAGES.filter((p) => p.slug !== page.slug);
  return (
    <article aria-labelledby="legal-title" className="pt-[76px]">
      <header className="px-6 pb-14 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-teal-deep">Informations légales</p>
        <h1 id="legal-title" className="text-[clamp(2.4rem,1.6rem+3vw,4rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink">
          {page.title}
        </h1>
        <p className="mt-5 text-[15px] text-muted">{page.updated}</p>
      </header>

      <div className="frame-joint grid gap-12 px-6 py-16 sm:px-10 lg:grid-cols-12 lg:px-14">
        <nav aria-label="Sommaire" className="lg:col-span-4">
          <div className="rounded-[24px] bg-surface p-6 ring-1 ring-line lg:sticky lg:top-28">
            <p className="text-[13px] text-muted">Sommaire</p>
            <ol className="mt-4 grid gap-1">
              {page.sections.map((section) => (
                <li key={section.heading}>
                  <a href={`#${toAnchorId(section.heading)}`} className="block rounded-[10px] px-3 py-2 text-[14px] text-ink-2 hover:bg-panel hover:text-ink">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="grid gap-12 lg:col-span-8">
          {page.sections.map((section) => (
            <section key={section.heading} id={toAnchorId(section.heading)} aria-labelledby={`${toAnchorId(section.heading)}-h`} className="max-w-[68ch]">
              <h2 id={`${toAnchorId(section.heading)}-h`} className="text-[24px] font-semibold tracking-[-0.025em] text-ink">
                {section.heading}
              </h2>
              <div className="mt-4 grid gap-4 text-[16px] leading-relaxed text-ink-2">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{linkify(paragraph)}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <nav aria-label="Autres pages légales" className="frame-joint px-6 py-10 sm:px-10 lg:px-14">
        <ul className="flex flex-wrap gap-2">
          {siblings.map((sibling) => (
            <li key={sibling.slug}>
              <Link href={`/${sibling.slug}/`} className="inline-flex h-10 items-center rounded-full bg-surface px-4 text-[14px] text-ink ring-1 ring-line hover:bg-panel">
                {sibling.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
