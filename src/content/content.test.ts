import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { findLegalPage, LEGAL_PAGES } from "@/content/legal";
import { findService, SERVICES } from "@/content/services";
import { COMPARISONS, DOORS, FOOTER, LEVELS, OFFER } from "@/content/site";

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value !== null && typeof value === "object") return Object.values(value).flatMap(collectStrings);
  return [];
}

function collectHrefs(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(collectHrefs);
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      key === "href" && typeof child === "string" ? [child] : collectHrefs(child),
    );
  }
  return [];
}

describe("findService", () => {
  it("returns the service for a known slug", () => {
    expect(findService("strategie-ia")?.slug).toBe("strategie-ia");
  });
  it("finds every listed service", () => {
    for (const service of SERVICES) expect(findService(service.slug)).toBe(service);
  });
  it("returns undefined for an unknown slug", () => {
    expect(findService("does-not-exist")).toBeUndefined();
  });
  it("returns undefined for an empty string", () => {
    expect(findService("")).toBeUndefined();
  });
});

describe("findLegalPage", () => {
  it("returns the page for a known slug", () => {
    expect(findLegalPage("cookies")?.slug).toBe("cookies");
  });
  it("finds every listed page", () => {
    for (const page of LEGAL_PAGES) expect(findLegalPage(page.slug)).toBe(page);
  });
  it("returns undefined for an unknown slug", () => {
    expect(findLegalPage("nope")).toBeUndefined();
  });
  it("returns undefined for an empty string", () => {
    expect(findLegalPage("")).toBeUndefined();
  });
});

describe("SERVICES integrity", () => {
  it("has six services", () => {
    expect(SERVICES).toHaveLength(6);
  });
  it("has unique kebab-case slugs", () => {
    const slugs = SERVICES.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(KEBAB_CASE);
  });
  it.each(SERVICES.map((s) => [s.slug, s] as const))("%s has the required structure", (_slug, service) => {
    expect(service.steps).toHaveLength(4);
    expect(service.faq).toHaveLength(3);
    expect(service.forYou.length).toBeGreaterThanOrEqual(3);
    expect(service.deliverables.length).toBeGreaterThanOrEqual(1);
    for (const text of collectStrings(service)) expect(text.trim()).not.toBe("");
  });
  it.each(SERVICES.map((s) => [s.slug, s.visual] as const))("%s visual exists under public/", (_slug, visual) => {
    expect(visual.startsWith("/")).toBe(true);
    expect(existsSync(path.join(process.cwd(), "public", visual))).toBe(true);
  });
});

describe("LEGAL_PAGES integrity", () => {
  it("has four pages", () => {
    expect(LEGAL_PAGES).toHaveLength(4);
  });
  it("has unique kebab-case slugs", () => {
    const slugs = LEGAL_PAGES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(KEBAB_CASE);
  });
  it.each(LEGAL_PAGES.map((p) => [p.slug, p] as const))("%s has content", (_slug, page) => {
    expect(page.title).not.toBe("");
    expect(page.sections.length).toBeGreaterThan(0);
    for (const section of page.sections) {
      expect(section.heading).not.toBe("");
      expect(section.paragraphs.length).toBeGreaterThan(0);
    }
  });
});

describe("site.ts links resolve", () => {
  const serviceSlugs = new Set(SERVICES.map((s) => s.slug));
  const legalSlugs = new Set(LEGAL_PAGES.map((p) => p.slug));
  const offreHrefs = collectHrefs([DOORS, OFFER, LEVELS, COMPARISONS]).filter((h) => h.startsWith("/offre/"));

  it("finds /offre/ links to check", () => {
    expect(offreHrefs.length).toBeGreaterThan(0);
  });
  it("maps every /offre/ href to a service slug", () => {
    for (const href of offreHrefs) {
      const match = /^\/offre\/([^/]+)\/$/.exec(href);
      expect(match, href).not.toBeNull();
      expect(serviceSlugs.has(match![1]), href).toBe(true);
    }
  });
  it("maps every legal footer href to a legal page", () => {
    expect(FOOTER.legal).toHaveLength(legalSlugs.size);
    for (const { href } of FOOTER.legal) {
      const match = /^\/([^/]+)\/$/.exec(href);
      expect(match, href).not.toBeNull();
      expect(legalSlugs.has(match![1]), href).toBe(true);
    }
  });
});

describe("copy rule: no dashes", () => {
  it("has no em-dash or en-dash in SERVICES", () => {
    for (const text of collectStrings(SERVICES)) expect(text).not.toMatch(/[–—]/);
  });
  it("has no em-dash or en-dash in LEGAL_PAGES", () => {
    for (const text of collectStrings(LEGAL_PAGES)) expect(text).not.toMatch(/[–—]/);
  });
});
