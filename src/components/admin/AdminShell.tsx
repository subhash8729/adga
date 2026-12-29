"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  FilePlus2,
  FileText,
  FolderOpen,
  Inbox,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Settings,
  Tags,
  TicketPercent,
  UserPlus,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const SIDEBAR_ITEMS = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/articles/create", label: "Create Article", Icon: FilePlus2 },
  { href: "/admin/referrals", label: "Create Referral", Icon: UserPlus },
  { href: "/admin/articles", label: "Get All Articles", Icon: FileText },
  { href: "/admin/courses", label: "Course CMS", Icon: BookOpen },
  { href: "/admin/newsflash", label: "Newsflash CMS", Icon: Megaphone },
  { href: "/admin/submissions", label: "Form Submissions", Icon: Inbox },
  { href: "/admin/categories", label: "Categories", Icon: Tags },
  { href: "/admin/coupons", label: "Coupons", Icon: TicketPercent },
  { href: "/admin/resources", label: "Resources", Icon: FolderOpen },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

export function AdminShell({
  children,
  adminEmail,
}: {
  children: React.ReactNode;
  adminEmail?: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    if (href === "/admin/articles") {
      return (
        pathname === "/admin/articles" ||
        (pathname.startsWith("/admin/articles/") &&
          !pathname.startsWith("/admin/articles/create"))
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  async function handleLogout() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // Ignore if env missing
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-gray-900">
      {/* Top Navbar mirroring existing site */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white px-4 py-2.5 shadow-sm md:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((s) => !s)}
              aria-label="Toggle admin sidebar"
              className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/assets/logo.png"
                alt="ADGA Logo"
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
              />
              <span className="hidden text-sm font-bold text-gray-900 sm:inline">
                Amit Dharaniya Global Academy
              </span>
            </Link>
          </div>

          <div className="hidden items-center gap-5 text-sm font-medium text-gray-700 xl:flex">
            <Link href="/" className="hover:text-orange-500">
              View Website
            </Link>
            <Link href="/courses" className="hover:text-orange-500">
              Our Courses
            </Link>
            <Link href="/blogs" className="hover:text-orange-500">
              Blogs
            </Link>
            <Link href="/contact" className="hover:text-orange-500">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {adminEmail && (
              <span className="hidden text-xs font-medium text-gray-500 md:inline">
                {adminEmail}
              </span>
            )}
            <Link
              href="/consultation"
              className="rounded bg-orange-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-orange-600"
            >
              Book Demo
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-61px)]">
        {/* Sidebar matching screenshot style */}
        <aside
          className={`fixed inset-y-[61px] left-0 z-30 w-64 shrink-0 overflow-y-auto border-r border-gray-200 bg-white p-4 transition-transform lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"
          }`}
        >
          <h2 className="mb-4 px-2 text-xl font-bold text-[#4f2eff]">
            Admin Panel
          </h2>
          <nav aria-label="Admin navigation" className="space-y-2">
            {SIDEBAR_ITEMS.map(({ href, label, Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#4f2eff] text-white shadow-sm"
                      : "bg-[#e5e7eb] text-gray-800 hover:bg-gray-300"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Backdrop for mobile sidebar */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 top-[61px] z-20 bg-black/30 lg:hidden"
          />
        )}

        {/* Content */}
        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
