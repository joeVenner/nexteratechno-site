import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SITE_URL } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "NET | Cabinet de conseil en intelligence artificielle";
const DESCRIPTION =
  "Next Era Technologies conçoit et déploie des assistants IA, des agents IA et des systèmes d’IA agentique, en local, dans le cloud ou en hybride, avec des modèles open source ou frontière.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
    // Add `en: "/en/"` back once the English version ships in this build.
    languages: { fr: "/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    siteName: "NET · Next Era Technologies",
    title: TITLE,
    description: DESCRIPTION,
    locale: "fr_FR",
    url: "/",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "NET, Next Era Technologies" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/img/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#f5f7f7",
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Next Era Technologies (NET)",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/net-logo-ink.svg`,
  description: DESCRIPTION,
  email: "contact@nexteratechno.com",
  areaServed: ["MA", "EU"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenue Mohamed El Yazidi, secteur 12, bloc B3, Hay Riad",
    addressLocality: "Rabat",
    addressCountry: "MA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <Nav />
        {/* Shared blueprint frame: every page renders inside the same bordered column. */}
        <div className="mx-auto max-w-[1360px] px-2 sm:px-4">
          <main id="main" className="frame">
            {children}
          </main>
          <div className="frame">
            <Footer />
          </div>
        </div>
        <div className="grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          // Static, build-time constant: no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
      </body>
    </html>
  );
}
