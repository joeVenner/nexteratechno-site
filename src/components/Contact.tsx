/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { CONTACT, CONTACT_EMAIL, INFO_EMAIL } from "@/content/site";
import { ContactForm } from "./ContactForm";

/** Closing section: dusk version of the hero landscape, promise on the left, form on the right. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="frame-joint p-3">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-navy">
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
        <div className="grid gap-10 px-6 py-14 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-20">
          <div className="text-white lg:col-span-5">
            <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-[#8fd3de]">{CONTACT.eyebrow}</p>
            <h2 id="contact-title" className="text-[clamp(2.2rem,1.5rem+2.6vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              {CONTACT.title} <span className="text-[#8fd3de]">{CONTACT.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-white/75">{CONTACT.intro}</p>
            <dl className="mt-10 grid gap-5 text-[15px]">
              <div>
                <dt className="text-white/60">{CONTACT.projectLabel}</dt>
                <dd><a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{CONTACT_EMAIL}</a></dd>
              </div>
              <div>
                <dt className="text-white/60">{CONTACT.otherLabel}</dt>
                <dd><a href={`mailto:${INFO_EMAIL}`} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{INFO_EMAIL}</a></dd>
              </div>
            </dl>
          </div>
          <div className="relative lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
