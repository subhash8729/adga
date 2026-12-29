import Link from "next/link";
import {
  Facebook,
  FileText,
  Instagram,
  Linkedin,
  Lock,
  Scale,
  Youtube,
} from "lucide-react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import type { SiteSettings } from "@/types/database";

export function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { label: "Facebook", href: settings.facebook_url, Icon: Facebook },
    { label: "Instagram", href: settings.instagram_url, Icon: Instagram },
    { label: "LinkedIn", href: settings.linkedin_url, Icon: Linkedin },
    { label: "YouTube", href: settings.youtube_url, Icon: Youtube },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="w-full">
      {/* Top burnt-orange bar */}
      <div className="bg-orange-500 py-4">
        <nav
          aria-label="Footer quick links"
          className="mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-sm font-semibold text-white md:text-[15px]"
        >
          <Link href="/amitdharaniya" className="hover:underline">
            About Amit Dharaniya
          </Link>
          <Link href="/courses" className="hover:underline">
            Courses
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
        </nav>
      </div>

      {/* Main footer body */}
      <div className="bg-gray-50 px-6 py-12 md:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 text-center md:grid-cols-3 md:text-left">
          <div>
            <h3 className="mb-2.5 text-lg font-extrabold text-gray-900">
              About
            </h3>
            <p className="text-sm leading-relaxed text-gray-700">
              {settings.footer_about ||
                "Amit Dharaniya is not just a finance educator. He is one of India's first IFRS corporate trainers, a mentor with more than 35 years of experience, & a trusted name in the ACCA community."}
            </p>
          </div>

          <div>
            <NewsletterForm />
          </div>

          <div className="flex flex-col items-center md:items-end">
            <h3 className="mb-3 text-base font-extrabold text-orange-500">
              Contact
            </h3>
            <div className="flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm transition hover:scale-105 hover:bg-orange-600"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom yellow copyright strip (icon stack on mobile, inline on desktop — matching PDF) */}
      <div className="bg-[#f9d632] px-6 py-3 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs font-semibold text-gray-900 sm:flex-row">
          <span className="hidden sm:inline">
            © {new Date().getFullYear()} Amit Dharaniya Global Academy
          </span>

          <div className="grid w-full grid-cols-3 gap-2 text-center sm:flex sm:w-auto sm:items-center sm:gap-6">
            <Link
              href="/guidelines/copyright"
              className="flex flex-col items-center gap-1 hover:underline sm:flex-row sm:gap-1.5"
            >
              <Scale className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span>Copyright</span>
            </Link>
            <Link
              href="/guidelines/privacy"
              className="flex flex-col items-center gap-1 hover:underline sm:flex-row sm:gap-1.5"
            >
              <Lock className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span>Privacy</span>
            </Link>
            <Link
              href="/guidelines/terms"
              className="flex flex-col items-center gap-1 hover:underline sm:flex-row sm:gap-1.5"
            >
              <FileText className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span>Terms</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
