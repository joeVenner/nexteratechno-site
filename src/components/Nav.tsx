"use client";

import { List, X } from "@phosphor-icons/react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useState } from "react";
import { CTA_CONTACT, NAV_LINKS } from "@/content/site";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";
import Link from "next/link";

const CONDENSE_AFTER_PX = 24;

/**
 * Sticky nav that condenses into a frosted pill once the page scrolls
 * (state transition: tells the reader they left the hero).
 */
export function Nav() {
  const { scrollY } = useScroll();
  const shouldReduce = useReducedMotion();
  const [isCondensed, setIsCondensed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > CONDENSE_AFTER_PX;
    if (next !== isCondensed) setIsCondensed(next);
  });

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3">
      <motion.nav
        aria-label="Navigation principale"
        animate={{ maxWidth: isCondensed ? 920 : 1320 }}
        transition={shouldReduce ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`glass pointer-events-auto relative w-full rounded-full transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          isCondensed
            ? "bg-white/75 shadow-[var(--shadow-soft)] ring-1 ring-line backdrop-blur-xl"
            : "bg-transparent ring-1 ring-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-2">
          <Link href="/#top" aria-label="NET, retour en haut de page" className="shrink-0">
            <Logo className="h-8 w-auto" />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-[14px] text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ButtonLink href="/#contact" className="!h-10 !px-4 !text-[14px] max-sm:hidden">
              {CTA_CONTACT}
            </ButtonLink>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-ink ring-1 ring-line-strong lg:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
            </button>
          </div>
        </div>
        {isMenuOpen ? (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-[calc(100%+8px)] rounded-[24px] bg-white p-3 shadow-[var(--shadow-lift)] ring-1 ring-line lg:hidden"
          >
            <ul className="grid">
              {[...NAV_LINKS, { label: CTA_CONTACT, href: "/#contact" }].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-[14px] px-4 py-3 text-[16px] text-ink hover:bg-panel"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </motion.nav>
    </header>
  );
}
