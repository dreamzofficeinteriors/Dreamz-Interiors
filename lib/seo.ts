import type { Metadata } from "next";
import { brandContent } from "@/content/brand";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dreamzinteriorspune.in";

const defaultKeywords = [
  "commercial interiors in Pune",
  "commercial interior designers in Pune",
  "office interiors Pune",
  "office furniture in Pune",
  "modular workstations Pune",
  "turnkey office interiors Pune",
  "corporate office interiors Chinchwad PCMC",
  "commercial furniture Baner Kharadi Hinjewadi",
  "Dreamz Interiors Pune",
];

export function constructMetadata({
  title,
  description,
  path = "",
  image = "/placeholders/og-cover.jpg",
  keywords,
  absoluteTitle = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
} = {}): Metadata {
  const fullTitle = absoluteTitle && title
    ? title
    : title
    ? `${title} | ${brandContent.legalName}`
    : `Commercial Interiors & Office Furniture in Pune | ${brandContent.legalName}`;

  const metaDescription =
    description ||
    `Dreamz Interiors delivers commercial interiors, modular workstations, and turnkey office furniture in Pune (Chinchwad, Baner, Kharadi, Balewadi, Hinjewadi) & across India. 20,000+ workstations & 10 Lakh+ sq. ft. completed.`;

  const canonicalUrl = `${siteUrl}${path}`;

  return {
    title: fullTitle,
    description: metaDescription,
    keywords: keywords || defaultKeywords,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: brandContent.legalName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${brandContent.legalName} — Commercial Interiors & Modular Workspaces in Pune`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: brandContent.legalName,
    alternateName: brandContent.name,
    url: siteUrl,
    logo: `${siteUrl}/placeholders/logo.png`,
    image: `${siteUrl}/placeholders/og-cover.jpg`,
    description:
      "Commercial interiors, modular office workstations, executive cabin furniture, and turnkey workspace solutions in Pune and across India. 20,000+ workstations delivered and 10 Lakh+ sq. ft. completed.",
    slogan: brandContent.tagline,
    email: "dreamzinteriorspune@gmail.com",
    telephone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+917498061700",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Techno Center, PCMC Link Rd., Behind Gawade Petrol Pump, Chinchwad",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411033",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.634,
      longitude: 73.791,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "18:30",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Pimpri-Chinchwad" },
      { "@type": "Place", name: "Baner, Pune" },
      { "@type": "Place", name: "Kharadi, Pune" },
      { "@type": "Place", name: "Balewadi, Pune" },
      { "@type": "Place", name: "Hinjewadi, Pune" },
      { "@type": "Place", name: "Magarpatta, Pune" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "City", name: "Noida" },
      { "@type": "City", name: "New Delhi" },
      { "@type": "City", name: "Kolkata" },
      { "@type": "City", name: "Hyderabad" },
      { "@type": "City", name: "Bengaluru" },
      { "@type": "Country", name: "India" },
    ],
    knowsAbout: [
      "Commercial Interiors in Pune",
      "Modular Office Workstations",
      "Commercial Office Furniture",
      "Turnkey Workspace Fit-Outs",
      "Cabin & MD Tables",
      "Conference & Boardroom Tables",
      "Training Tables & Reception Counters",
      "Office Space Planning",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+917498061700",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };
}
