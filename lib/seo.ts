import { Metadata } from "next";
import { BUSINESS } from "./constants";

export const SITE_URL = BUSINESS.siteUrl;

export const defaultMetadata: Metadata = {
  title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
  description:
    "Roofing, exteriors, remodels, additions, new construction, and deck building for Terre Haute homeowners.",
  keywords: [
    "Terre Haute roofing",
    "roof replacement",
    "home additions",
    "remodeling Terre Haute",
    "deck builder Indiana",
    "Lucas Construction",
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
    description:
      "Premium roofing, exteriors, remodels, additions, new construction, and decks across the Wabash Valley.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Lucas Construction roofing project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
    description:
      "Premium roofing, exteriors, remodels, additions, new construction, and decks across the Wabash Valley.",
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  image: "https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=1600&q=80",
  telephone: BUSINESS.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.location,
    addressRegion: "IN",
    addressCountry: "US",
  },
  areaServed: BUSINESS.serviceAreas.map((city) => ({ "@type": "Place", name: city })),
  url: SITE_URL,
};
