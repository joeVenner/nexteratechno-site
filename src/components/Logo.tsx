/* eslint-disable @next/next/no-img-element -- static SVG brand asset, no optimisation needed */

interface LogoProps {
  readonly tone?: "ink" | "light";
  readonly className?: string;
}

/** The official "net." wordmark (from nexteratechno.com), ink or light variant. */
export function Logo({ tone = "ink", className }: LogoProps) {
  return (
    <img
      src={`/brand/net-logo-${tone}.svg`}
      alt="net. Next Era Technologies"
      width={999}
      height={542}
      className={className}
    />
  );
}
