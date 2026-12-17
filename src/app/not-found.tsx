/* eslint-disable @next/next/no-img-element -- static export with pre-optimised WebP sources */
import { ButtonLink } from "@/components/ButtonLink";

/** 404 in the new design (exported as out/404.html for the static host). */
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="grid min-h-[80dvh] place-items-center px-6 pt-[76px] text-center">
      <div>
        <img src="/img/obj/voxel-cube.webp" alt="" width={800} height={800} className="mx-auto h-44 w-auto" />
        <h1 id="nf-title" className="mt-6 text-[clamp(2.2rem,1.6rem+2vw,3.4rem)] font-semibold tracking-[-0.04em] text-ink">
          Page introuvable.
        </h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-[17px] text-muted">Cette page n’existe pas ou a été déplacée.</p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">Retour à l’accueil</ButtonLink>
        </div>
      </div>
    </section>
  );
}
