import { isValidElement, type ReactElement, type ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { LEGAL_PAGES } from "@/content/legal";
import { linkify, toAnchorId } from "@/components/LegalArticle";

interface AnchorProps {
  readonly href: string;
  readonly rel?: string;
  readonly target?: string;
  readonly children: string;
}

function asAnchor(node: ReactNode): ReactElement<AnchorProps> {
  if (!isValidElement<AnchorProps>(node)) throw new Error("expected a React element");
  return node;
}

describe("toAnchorId", () => {
  it("strips accents and kebab-cases", () => {
    expect(toAnchorId("Éditeur du site")).toBe("editeur-du-site");
  });
  it("trims leading and trailing punctuation", () => {
    expect(toAnchorId("  ...Hébergement !? ")).toBe("hebergement");
  });
  it("collapses runs of separators", () => {
    expect(toAnchorId("A  &  B")).toBe("a-b");
  });
  it("returns an empty string for punctuation only", () => {
    expect(toAnchorId("?!")).toBe("");
  });
  it("returns an empty string for empty input", () => {
    expect(toAnchorId("")).toBe("");
  });
  it.each(LEGAL_PAGES.map((p) => [p.slug, p] as const))("%s has unique non-empty section ids", (_slug, page) => {
    const ids = page.sections.map((s) => toAnchorId(s.heading));
    for (const id of ids) expect(id).not.toBe("");
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("linkify", () => {
  it("leaves plain text untouched", () => {
    expect(linkify("Aucun lien ici.")).toEqual(["Aucun lien ici."]);
  });
  it("returns an empty-string part for empty input", () => {
    expect(linkify("")).toEqual([""]);
  });
  it("turns an email into a mailto link", () => {
    const nodes = linkify("Contact : contact@nexteratechno.com.");
    expect(nodes[0]).toBe("Contact : ");
    const anchor = asAnchor(nodes[1]);
    expect(anchor.type).toBe("a");
    expect(anchor.props.href).toBe("mailto:contact@nexteratechno.com");
    expect(anchor.props.children).toBe("contact@nexteratechno.com");
    expect(anchor.props.target).toBeUndefined();
  });
  it("keeps the trailing period outside the email link", () => {
    const nodes = linkify("Écrivez à a@b.com.");
    expect(asAnchor(nodes[1]).props.children).toBe("a@b.com");
    expect(nodes[2]).toBe(".");
  });
  it("turns www.cndp.ma into a safe external https link", () => {
    const nodes = linkify("Voir www.cndp.ma.");
    const anchor = asAnchor(nodes[1]);
    expect(anchor.props.href).toBe("https://www.cndp.ma");
    expect(anchor.props.target).toBe("_blank");
    expect(anchor.props.rel).toBe("noopener noreferrer");
    expect(nodes[2]).toBe(".");
  });
  it("handles several links in one paragraph", () => {
    const nodes = linkify("x@y.com ou www.cndp.ma");
    expect(nodes.filter((n) => isValidElement(n))).toHaveLength(2);
  });
  it("gives each link a unique key", () => {
    const nodes = linkify("x@y.com x@y.com");
    const keys = nodes.filter(isValidElement).map((n) => n.key);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
