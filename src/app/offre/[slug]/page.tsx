import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { OtherServices, ServiceCta, ServiceHero, ServiceIntro, ServiceOutcome, ServiceSteps } from "@/components/ServiceDetail";
import { SERVICES, findService } from "@/content/services";

/** Only the six known services exist: anything else is a 404 at build time. */
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/offre/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  const title = `${service.name} | NET`;
  return {
    title,
    description: service.intro,
    alternates: { canonical: `/offre/${service.slug}/` },
    openGraph: { title, description: service.sub, url: `/offre/${service.slug}/`, images: ["/img/og.jpg"] },
  };
}

export default async function ServicePage({ params }: PageProps<"/offre/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  return (
    <>
      <ServiceHero service={service} />
      <ServiceIntro service={service} />
      <ServiceSteps service={service} />
      <ServiceOutcome service={service} />
      <Faq id="faq-service" title="Questions fréquentes" items={service.faq} />
      <OtherServices service={service} />
      <ServiceCta />
    </>
  );
}
