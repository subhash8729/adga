import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { NavigationFeedback } from "@/components/layout/NavigationFeedback";
import { getSiteSettings } from "@/services/public-data";
import {
  educationalOrganizationJsonLd,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favicon = settings.favicon_url || "/assets/logo.png";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default:
        "Best ACCA Coaching in India | Amit Dharaniya Global Academy",
      template: `%s | ${SITE_NAME}`,
    },
    description:
      "ACCA Coaching in India by Amit Dharaniya, one of India's first IFRS Corporate Trainers. Get guaranteed placement (4.5L - 6L PA) with our expert-led, 100% successful programs (Online/Hybrid/Classroom).",
    icons: {
      icon: favicon,
      apple: favicon,
    },
    openGraph: {
      siteName: settings.site_name || SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: "/assets/banner-1.webp",
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = educationalOrganizationJsonLd();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={plusJakarta.variable}>
      <body className="min-h-screen bg-white font-sans text-[#171717] antialiased selection:bg-orange-100 selection:text-orange-600">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <NavigationFeedback />
        {children}
      </body>
    </html>
  );
}
