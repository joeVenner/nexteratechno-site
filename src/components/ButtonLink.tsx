import { ArrowUpRight, ArrowDown } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import Link from "next/link";

interface ButtonLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: "primary" | "ghost" | "light";
  readonly icon?: "up-right" | "down";
  readonly className?: string;
}

const VARIANTS = {
  primary: "bg-ink text-white hover:bg-navy-2 shadow-[0_1px_0_rgb(255_255_255/0.12)_inset,0_8px_20px_-8px_rgb(8_26_43/0.5)]",
  ghost: "bg-white/70 text-ink ring-1 ring-line-strong backdrop-blur hover:bg-white",
  light: "bg-white text-ink hover:bg-teal-wash",
} as const;

/** Pill CTA. Label stays on one line; tactile press via translate. */
export function ButtonLink({ href, children, variant = "primary", icon = "up-right", className = "" }: ButtonLinkProps) {
  const Icon = icon === "down" ? ArrowDown : ArrowUpRight;
  return (
    <Link
      href={href}
      className={`group inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-medium transition-[transform,background-color] duration-300 ease-[var(--ease-out-expo)] active:translate-y-px ${VARIANTS[variant]} ${className}`}
    >
      {children}
      <Icon
        size={16}
        weight="bold"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
