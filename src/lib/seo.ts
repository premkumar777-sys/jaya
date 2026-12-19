import type { Metadata } from "next";
import { SITE } from "@/data/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE.domain;

export function buildPageMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = path === "" ? title : `${title} — ${SITE.name}`;
  const canonical = `${baseUrl}${path}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: SITE.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${SITE.descriptor}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: baseUrl,
    jobTitle: "Youth Advocate & TEDx Speaker",
    description: SITE.positioning,
    homeLocation: {
      "@type": "Place",
      name: SITE.location,
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "St. Francis College for Women",
      },
      {
        "@type": "EducationalOrganization",
        name: "Indian School of Development Management",
      },
    ],
    award: [
      "Young Trustbuilder of the Year 2026 — Initiatives of Change International",
      "Vishishta Mahila Puraskaram 2024 — Government of Telangana",
      "Gandhi-King Scholarly Exchange Initiative Scholar 2023",
    ],
    sameAs: [SITE.social.linkedin, SITE.social.instagram, SITE.social.tedx],
  };
}
