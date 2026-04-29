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
        url: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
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
    images: [`${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`],
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  legalName: BUSINESS.legalName,
  alternateName: BUSINESS.name,
  name: BUSINESS.name,
  logo: `${SITE_URL}/images/logo-white.svg`,
  image: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
  telephone: BUSINESS.phone,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address,
    addressLocality: BUSINESS.location,
    postalCode: BUSINESS.zip,
    addressRegion: "IN",
    addressCountry: "US",
  },
  areaServed: BUSINESS.serviceAreas.map((city) => ({
    "@type": "Place",
    name: city,
  })),
  url: SITE_URL,
};
