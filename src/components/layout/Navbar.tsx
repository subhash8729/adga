"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import type { SiteSettings } from "@/types/database";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/accaworld", label: "World of ACCA" },
  { href: "/amitdharaniya", label: "Amit Dharaniya" },
  { href: "/courses", label: "Our Courses" },
  { href: "/life-at-adga", label: "Life @ ADGA" },
  { href: "/resources", label: "Resources" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoSrc = settings.logo_url || "/assets/logo.png";
  const mobileLogoSrc = settings.mobile_logo_url || logoSrc;
  const ctaText = settings.header_cta_text || "Book Demo";
  const ctaHref = settings.header_cta_href || "/consultation";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-white shadow-sm">
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-[1440px] px-4 py-2.5 md:px-8"
      >
        {/* Desktop */}
        <div className="hidden items-center justify-between lg:flex">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src={logoSrc}
              alt={`${settings.site_name} Logo`}
              width={72}
              height={72}
              className="h-16 w-16 object-contain"
              priority
              unoptimized={logoSrc.startsWith("http")}
            />
          </Link>

          <ul className="flex items-center space-x-6 text-[15px] font-medium">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li
                  key={link.href}
                  className={
                    active
                      ? "border-b-2 border-orange-500 pb-1 text-orange-500"
                      : "pb-1 text-black transition hover:text-orange-500"
                  }
                >
                  <Link href={link.href}>{link.label}</Link>
                </li>
              );
            })}
          </ul>

          <Link
            href={ctaHref}
            className="shrink-0 rounded bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            {ctaText}
          </Link>
        </div>

        {/* Mobile & Tablet */}
        <div className="flex items-center justify-between gap-2 lg:hidden">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <Link href="/" className="shrink-0">
              <Image
                src={mobileLogoSrc}
                alt={`${settings.site_name} Logo`}
                width={50}
                height={50}
                className="h-12 w-12 object-contain"
                priority
                unoptimized={mobileLogoSrc.startsWith("http")}
              />
            </Link>
            <div className="flex min-w-0 flex-col gap-1 text-[11px] leading-tight text-black">
              <a
                href={`tel:${settings.contact_phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-1 truncate hover:text-orange-500"
              >
                <Phone className="h-3 w-3 shrink-0" />
                <span className="truncate">{settings.contact_phone}</span>
              </a>
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-1 truncate hover:text-orange-500"
              >
                <Mail className="h-3 w-3 shrink-0" />
                <span className="truncate">{settings.contact_email}</span>
              </a>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={ctaHref}
              className="whitespace-nowrap rounded bg-orange-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
            >
              {ctaText}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="rounded-md p-2 text-gray-800 hover:bg-gray-100"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="mt-3 border-t border-gray-200 pb-3 pt-2 lg:hidden">
            <ul className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                        active
                          ? "bg-orange-50 text-orange-500"
                          : "text-gray-800 hover:bg-gray-50 hover:text-orange-500"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
