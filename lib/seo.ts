import { Metadata } from "next";
import { BUSINESS } from "./constants";

export const SITE_URL = BUSINESS.siteUrl;

export const defaultMetadata: Metadata = {
  title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
  description:
    "Lucas Construction provides premium roofing, exteriors, kitchen & bath remodels, home additions, deck building, patios, custom cabinets, and new construction services for Terre Haute and the Wabash Valley. Licensed, insured, and A+ BBB rated since 2012.",
  keywords: [
    "Terre Haute roofing",
    "roof replacement",
    "home remodeling",
    "kitchen remodel",
    "bathroom remodel",
    "home additions",
    "deck builder",
    "patio installation",
    "custom cabinets",
    "new construction",
    "exterior contractor",
    "Vigo County construction",
    "Wabash Valley",
    "siding installation",
    "storm damage repair",
    "Lucas Construction",
  ],
  authors: [{ name: BUSINESS.name, url: SITE_URL }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
    description:
      "Premium roofing, exteriors, kitchen & bath remodels, home additions, deck building, patios, custom cabinets, and new construction across the Wabash Valley. Licensed, insured, and A+ BBB rated.",
    images: [
      {
        url: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
        width: 1600,
        height: 900,
        alt: "Lucas Construction roofing and exterior project in Terre Haute",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_URL,
    creator: `@${BUSINESS.name}`,
    title: `${BUSINESS.name} | ${BUSINESS.tagline}`,
    description:
      "Premium roofing, exteriors, kitchen & bath remodels, home additions, deck building, patios, custom cabinets, and new construction across the Wabash Valley.",
    images: [`${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`],
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  legalName: BUSINESS.legalName,
  alternateName: BUSINESS.name,
  name: BUSINESS.name,
  description:
    "Lucas Construction is a licensed and insured general contractor serving Terre Haute and the Wabash Valley since 2012. We specialize in roofing, exteriors, kitchen and bath remodels, home additions, deck building, patios, custom cabinets, and new construction.",
  logo: `${SITE_URL}/images/logo-white.svg`,
  image: `${SITE_URL}/images/terre-haute-roofing-siding-1024.webp`,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.4667,
    longitude: -87.4139,
  },
  areaServed: BUSINESS.serviceAreas.map((city) => ({
    "@type": "Place",
    name: city,
  })),
  url: SITE_URL,
  sameAs: [],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "18:00",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Roofing & Exteriors",
          description: "Roof replacement, repairs, gutters, and siding installation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Kitchen & Bath Remodels",
          description: "Custom kitchen and bathroom remodeling services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home Additions",
          description: "Room additions, second-story additions, and expansions",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Deck Building",
          description: "Custom deck design and construction",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Patios & Outdoor Living",
          description: "Patio installation and outdoor living spaces",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Cabinets",
          description: "Built-in cabinetry and storage solutions",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "New Construction",
          description: "Custom home building and new construction",
        },
      },
    ],
  },
};
