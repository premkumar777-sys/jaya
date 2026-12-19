import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { buildPageMetadata, buildPersonJsonLd } from "@/lib/seo";
import { SITE } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F6F1E7",
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: `${SITE.name} — ${SITE.descriptor}`,
    description: SITE.positioning,
    path: "",
  }),
  keywords: [
    "Jayalaxmi Aripina",
    "Youth Advocate",
    "Hyderabad",
    "TEDxTRP",
    "Young Trustbuilder of the Year 2026",
    "Children's Parliament",
    "Sanitation Worker Dignity",
    "Grassroots Governance",
    "Initiatives of Change International",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = buildPersonJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sourceSans.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#171412] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#5E1924] focus:px-4 focus:py-2 focus:text-[#FAF7F1] focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <SiteHeader />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}
