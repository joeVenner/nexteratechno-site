/**
 * Legal pages, verbatim from nexteratechno.com (last updated 14 December 2026).
 * Legal copy is never reworded here: any change needs the company's approval.
 * E-mail addresses and www.cndp.ma are turned into links by the renderer.
 */

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface LegalPage {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly updated: string;
  readonly sections: readonly LegalSection[];
}

const UPDATED = "Dernière mise à jour : 14 décembre 2026";

export const LEGAL_PAGES: readonly LegalPage[] = [
  {
    slug: "mentions-legales",
    title: "Mentions légales",
    description: "Informations sur l’éditeur et l’hébergeur du site nexteratechno.com.",
    updated: UPDATED,
    sections: [
      {
        heading: "Éditeur du site",
        paragraphs: [
          "Le site nexteratechno.com est édité par Next Era Technologies, société à responsabilité limitée à associé unique (SARL AU).",
          "Siège social : Avenue Mohamed El Yazidi, secteur 12, bloc B3, Hay Riad, Rabat, Maroc.",
          "Registre du commerce de Rabat : 204503. ICE : 004054620000042. Identifiant fiscal : 73478396. Taxe professionnelle : 25503328.",
          "Contact : contact@nexteratechno.com.",
        ],
      },
      { heading: "Directeur de la publication", paragraphs: ["Yassine Lahrech."] },
      {
        heading: "Hébergement",
        paragraphs: [
          "Le site est hébergé par Cloudflare, Inc. (service Cloudflare Pages), 101 Townsend St, San Francisco, CA 94107, États-Unis.",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "Les textes, éléments graphiques, logos et la structure du site sont la propriété de Next Era Technologies, sauf mention contraire. Toute reproduction ou réutilisation sans autorisation écrite préalable est interdite.",
          "Les noms de modèles et de fournisseurs cités (par exemple GPT, Claude, Gemini, Llama, Mistral, Qwen) sont des marques de leurs détenteurs respectifs. Leur mention est purement descriptive.",
        ],
      },
      {
        heading: "Responsabilité",
        paragraphs: [
          "Les informations publiées sur ce site sont fournies à titre indicatif. Elles ne constituent ni un conseil personnalisé ni une offre contractuelle. Next Era Technologies s’efforce de les tenir à jour mais ne peut garantir qu’elles sont exactes et complètes à tout moment.",
          "Les liens vers des sites tiers sont fournis pour information. Next Era Technologies n’est pas responsable de leur contenu.",
        ],
      },
      {
        heading: "Droit applicable",
        paragraphs: [
          "Le présent site est soumis au droit marocain. À défaut d’accord amiable, tout litige relève des tribunaux compétents de Rabat.",
        ],
      },
    ],
  },
  {
    slug: "confidentialite",
    title: "Politique de confidentialité",
    description: "Comment Next Era Technologies traite les données personnelles collectées sur ce site.",
    updated: UPDATED,
    sections: [
      {
        heading: "Responsable du traitement",
        paragraphs: [
          "Next Era Technologies SARL AU, Avenue Mohamed El Yazidi, secteur 12, bloc B3, Hay Riad, Rabat, Maroc. Contact : contact@nexteratechno.com.",
        ],
      },
      {
        heading: "Données collectées",
        paragraphs: [
          "Le site ne collecte des données personnelles que lorsque vous remplissez le formulaire de contact : nom, adresse e-mail, organisation (facultatif), sujet et message.",
          "Le site n’utilise aucun outil de mesure d’audience ni de publicité.",
        ],
      },
      {
        heading: "Finalités et base légale",
        paragraphs: [
          "Ces données servent uniquement à répondre à votre demande et, le cas échéant, à préparer une proposition commerciale. Le traitement repose sur votre consentement, donné en cochant la case du formulaire, et sur les mesures précontractuelles prises à votre demande.",
        ],
      },
      {
        heading: "Destinataires",
        paragraphs: [
          "Les données sont destinées à Next Era Technologies uniquement. Elles ne sont ni vendues ni cédées.",
          "Pour fonctionner, le site s’appuie sur des prestataires techniques : Google (Google Workspace, qui achemine et conserve les messages reçus) et Cloudflare (hébergement du site). Ces prestataires peuvent traiter des données en dehors du Maroc, dans le cadre de leurs engagements contractuels de protection des données.",
        ],
      },
      {
        heading: "Durée de conservation",
        paragraphs: [
          "Les messages reçus sont conservés pendant trois ans au plus après le dernier échange, puis supprimés, sauf relation contractuelle en cours ou obligation légale.",
        ],
      },
      {
        heading: "Vos droits",
        paragraphs: [
          "Conformément à la loi n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel, vous disposez d’un droit d’accès, de rectification et d’opposition. Si le RGPD vous est applicable, vous disposez aussi d’un droit d’effacement, de limitation et de portabilité.",
          "Pour exercer ces droits, écrivez à information@nexteratechno.com. Vous pouvez également adresser une réclamation à la Commission nationale de contrôle de la protection des données à caractère personnel (CNDP), www.cndp.ma.",
        ],
      },
      {
        heading: "Polices de caractères",
        paragraphs: [
          "Les polices du site sont chargées depuis les serveurs de Google Fonts. Lors de ce chargement, votre adresse IP est transmise à Google. Aucun cookie n’est déposé à cette occasion.",
        ],
      },
      {
        heading: "Sécurité",
        paragraphs: ["Le site est servi exclusivement en HTTPS. Les échanges entre votre navigateur et le site sont chiffrés."],
      },
    ],
  },
  {
    slug: "conditions-utilisation",
    title: "Conditions d’utilisation",
    description: "Règles d’utilisation du site nexteratechno.com.",
    updated: UPDATED,
    sections: [
      {
        heading: "Objet",
        paragraphs: [
          "Les présentes conditions encadrent l’accès et l’utilisation du site nexteratechno.com. En naviguant sur le site, vous les acceptez.",
        ],
      },
      {
        heading: "Accès au site",
        paragraphs: [
          "Le site est accessible gratuitement. Next Era Technologies peut en suspendre l’accès, notamment pour maintenance, sans préavis ni indemnité.",
        ],
      },
      {
        heading: "Contenu",
        paragraphs: [
          "Le contenu du site présente les services de Next Era Technologies à titre d’information. Les exemples présentés sont illustratifs. Toute prestation fait l’objet d’une proposition et d’un contrat distincts.",
        ],
      },
      {
        heading: "Formulaire de contact",
        paragraphs: [
          "Vous vous engagez à fournir des informations exactes et à ne transmettre aucun contenu illicite, offensant ou malveillant par le formulaire.",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "Les éléments du site sont protégés par le droit de la propriété intellectuelle. Toute reproduction sans autorisation est interdite.",
        ],
      },
      {
        heading: "Modification",
        paragraphs: ["Next Era Technologies peut modifier ces conditions à tout moment. La version en ligne est celle qui s’applique."],
      },
      { heading: "Droit applicable", paragraphs: ["Ces conditions sont soumises au droit marocain."] },
    ],
  },
  {
    slug: "cookies",
    title: "Politique de cookies",
    description: "Les cookies et traceurs utilisés sur ce site.",
    updated: UPDATED,
    sections: [
      {
        heading: "Pas de suivi publicitaire",
        paragraphs: [
          "Ce site n’utilise aucun cookie publicitaire, aucun cookie de réseau social et aucun outil de mesure d’audience.",
        ],
      },
      {
        heading: "Cookies techniques",
        paragraphs: [
          "Notre hébergeur Cloudflare peut déposer des cookies strictement nécessaires à la sécurité du site, par exemple pour distinguer les visiteurs des robots malveillants. Ces cookies ne servent pas à vous suivre et ne nécessitent pas votre consentement.",
        ],
      },
      {
        heading: "Gérer les cookies",
        paragraphs: [
          "Vous pouvez bloquer ou supprimer les cookies dans les réglages de votre navigateur. Le blocage des cookies techniques peut gêner l’accès au site.",
        ],
      },
      { heading: "Contact", paragraphs: ["Pour toute question : information@nexteratechno.com."] },
    ],
  },
];

export function findLegalPage(slug: string): LegalPage | undefined {
  return LEGAL_PAGES.find((page) => page.slug === slug);
}
