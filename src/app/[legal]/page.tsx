import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalArticle } from "@/components/LegalArticle";
import { LEGAL_PAGES, findLegalPage } from "@/content/legal";

/** Only the four legal pages exist at the root level: anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): { legal: string }[] {
  return LEGAL_PAGES.map((page) => ({ legal: page.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[legal]">): Promise<Metadata> {
  const { legal } = await params;
  const page = findLegalPage(legal);
  if (!page) return {};
  return {
    title: `${page.title} | NET`,
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
  };
}

export default async function LegalPageRoute({ params }: PageProps<"/[legal]">) {
  const { legal } = await params;
  const page = findLegalPage(legal);
  if (!page) notFound();
  return <LegalArticle page={page} />;
}
