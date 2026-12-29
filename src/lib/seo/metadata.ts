import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://amitdharaniya.com"
).replace(/\/$/, "");

export const SITE_NAME = "Amit Dharaniya Global Academy";

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = `${SITE_URL}${input.path ?? ""}`;
  const image = input.ogImage
    ? input.ogImage.startsWith("http")
      ? input.ogImage
      : `${SITE_URL}${input.ogImage}`
    : `${SITE_URL}/assets/banner-1.webp`;

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      siteName: SITE_NAME,
      type: input.type ?? "website",
      images: [{ url: image, width: 1200, height: 630, alt: input.title }],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

export function educationalOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    alternateName: "ADGA",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.png`,
    email: "ceo@amitdharaniya.com",
    telephone: "+91-9119755757",
    description:
      "ACCA Coaching in India by Amit Dharaniya, one of India's first IFRS Corporate Trainers. Online, Hybrid & Classroom campuses in Dehradun and Chandigarh.",
    sameAs: [
      "https://www.facebook.com/amitdharaniyaglobalacademy",
      "https://www.instagram.com/amitdharaniya_acca/",
      "https://www.linkedin.com/company/amitdharaniyaglobalacademy/posts/?feedView=all",
      "https://www.youtube.com/@amitdharaniyaglobalacademy",
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress:
          "Above State Bank of India, Mussoorie Diversion Road, Malsi",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        postalCode: "248001",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress:
          "Third Floor, Tower 5 Maya Magnesia, SCO 18, Ambala - Chandigarh Expy, Zirakpur",
        addressLocality: "Chandigarh",
        addressRegion: "Punjab",
        postalCode: "140603",
        addressCountry: "IN",
      },
    ],
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amit Dharaniya",
    jobTitle: "Founder & Lead Mentor",
    worksFor: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    description:
      "One of India's first IFRS corporate trainers with 35+ years of experience at KPMG, TMF Group, Axis Risk Consulting, and BDO India.",
    image: `${SITE_URL}/assets/amit-dharaniya-1.jpg`,
    sameAs: ["https://www.linkedin.com/in/amit-dharaniya/"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
