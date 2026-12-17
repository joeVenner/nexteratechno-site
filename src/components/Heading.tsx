import type { ReactNode } from "react";

interface HeadingProps {
  readonly title: string;
  /** Second sentence, set in the brand teal (same family and weight, no font switch). */
  readonly accent?: string;
  readonly intro?: string;
  readonly eyebrow?: string;
  readonly align?: "left" | "center";
  readonly tone?: "light" | "dark";
  /** "sm" for headings that sit in a narrow side column. */
  readonly size?: "md" | "sm";
  readonly id?: string;
  readonly children?: ReactNode;
}

/** Section header: optional eyebrow, a two-tone headline, then a short intro stacked below. */
export function Heading({ title, accent, intro, eyebrow, align = "left", tone = "light", size = "md", id, children }: HeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";
  return (
    <div className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p
          className={`mb-4 font-mono text-[12px] uppercase tracking-[0.16em] ${isDark ? "text-teal" : "text-teal-deep"}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`text-balance ${size === "sm" ? "text-[clamp(1.9rem,1.5rem+1.2vw,2.5rem)]" : "text-[clamp(2rem,1.4rem+2.2vw,3.25rem)]"} font-semibold leading-[1.05] tracking-[-0.035em] ${isDark ? "text-white" : "text-ink"}`}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className={isDark ? "text-[#6fc7d4]" : "text-teal-deep"}>{accent}</span>
          </>
        ) : null}
      </h2>
      {intro ? (
        <p
          className={`mt-5 max-w-[60ch] text-pretty text-[17px] leading-relaxed ${isCenter ? "mx-auto" : ""} ${isDark ? "text-white/70" : "text-muted"}`}
        >
          {intro}
        </p>
      ) : null}
      {children}
    </div>
  );
}
