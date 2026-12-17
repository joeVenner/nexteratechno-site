import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, CTA_CONTACT, FOOTER, INFO_EMAIL, OFFER, COMMITMENTS_INTRO } from "@/content/site";
import { Logo } from "./Logo";
import Link from "next/link";

/** Footer: ink card with link columns and the giant dotted "net." wordmark (idea from looot). */
export function Footer() {
  const services = Object.values(OFFER.services);
  return (
    <footer className="frame-joint p-3">
      <div className="relative overflow-hidden rounded-[32px] bg-navy px-6 pt-14 text-white sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" className="h-12 w-auto" />
            <p className="mt-5 max-w-[30ch] text-[15px] leading-relaxed text-white/65">{FOOTER.tagline}</p>
            <Link href="/#contact" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-ink transition-colors hover:bg-teal-wash">
              {CTA_CONTACT}
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>
          <nav aria-label="Offre" className="lg:col-span-3">
            <p className="text-[13px] text-white/45">Offre</p>
            <ul className="mt-4 grid gap-2.5 text-[14px]">
              {services.map((service) => (
                <li key={service.href}><Link href={service.href} className="text-white/80 hover:text-white">{service.title}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Entreprise" className="lg:col-span-2">
            <p className="text-[13px] text-white/45">Entreprise</p>
            <ul className="mt-4 grid gap-2.5 text-[14px]">
              {FOOTER.company.map((link) => (
                <li key={link.href}><Link href={link.href} className="text-white/80 hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="text-[13px] text-white/45">Contact</p>
            <ul className="mt-4 grid gap-2.5 text-[14px]">
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="text-white/80 hover:text-white">{CONTACT_EMAIL}</a></li>
              <li><a href={`mailto:${INFO_EMAIL}`} className="text-white/80 hover:text-white">{INFO_EMAIL}</a></li>
              <li className="text-white/55">Hay Riad, Rabat, Maroc</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/10 py-6 text-[13px] text-white/50 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10">
          <p>{FOOTER.copyright}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:justify-center">
            {FOOTER.legal.map((link) => (
              <li key={link.href}><Link href={link.href} className="hover:text-white">{link.label}</Link></li>
            ))}
          </ul>
          <p>
            {COMMITMENTS_INTRO.partnerLabel} :{" "}
            <a href={COMMITMENTS_INTRO.partnerHref} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">{COMMITMENTS_INTRO.partnerName}</a>
          </p>
        </div>

        <p aria-hidden="true" className="dotted-word pointer-events-none -mb-[0.2em] select-none text-center text-[clamp(8rem,4rem+22vw,22rem)] font-bold leading-[0.85] tracking-[-0.06em]">
          net.
        </p>
      </div>
    </footer>
  );
}
