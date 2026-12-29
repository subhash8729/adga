"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  FilePlus2,
  FileText,
  FolderOpen,
  Inbox,
  Megaphone,
  Settings,
  TicketPercent,
  UserPlus,
} from "lucide-react";

interface OverviewCounts {
  articles: number;
  courses: number;
  newsflash: number;
  submissions: number;
  resources: number;
  referrals: number;
  coupons: number;
}

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState<OverviewCounts | null>(null);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.counts) setCounts(d.counts);
        if (d?.dbError) setDbError(d.dbError);
      })
      .catch(() => null);
  }, []);

  const cards = [
    { label: "Total Articles", value: counts?.articles, href: "/admin/articles", Icon: FileText, color: "text-blue-600 bg-blue-50" },
    { label: "Courses", value: counts?.courses, href: "/admin/courses", Icon: BookOpen, color: "text-orange-500 bg-orange-50" },
    { label: "Form Leads", value: counts?.submissions, href: "/admin/submissions", Icon: Inbox, color: "text-emerald-600 bg-emerald-50" },
    { label: "Newsflash Items", value: counts?.newsflash, href: "/admin/newsflash", Icon: Megaphone, color: "text-amber-600 bg-amber-50" },
    { label: "Resources", value: counts?.resources, href: "/admin/resources", Icon: FolderOpen, color: "text-indigo-600 bg-indigo-50" },
    { label: "Referrals", value: counts?.referrals, href: "/admin/referrals", Icon: UserPlus, color: "text-pink-600 bg-pink-50" },
    { label: "Coupons", value: counts?.coupons, href: "/admin/coupons", Icon: TicketPercent, color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <div className="space-y-6">
      {dbError && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-bold">Database permission setup needed</p>
          <p className="mt-1 text-xs">
            Supabase returned: <code>{dbError}</code>. Run{" "}
            <code>supabase/migrations/0003_grants_and_course_logo.sql</code> in
            your Supabase SQL Editor to enable full table access, admin profiles,
            and course logos.
          </p>
        </div>
      )}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome to ADGA Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage articles, courses, batches, newsflash announcements, resources,
          referrals, coupons, form submissions, and site settings.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admin/articles/create"
            className="inline-flex items-center gap-2 rounded-lg bg-[#4f2eff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3f22d6]"
          >
            <FilePlus2 className="h-4 w-4" />
            Create Article
          </Link>
          <Link
            href="/admin/courses"
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
          >
            <BookOpen className="h-4 w-4" />
            Manage Courses
          </Link>
          <Link
            href="/admin/submissions"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Inbox className="h-4 w-4" />
            View Leads
          </Link>
          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Settings className="h-4 w-4" />
            Site Settings
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, href, Icon, color }) => (
          <Link
            key={label}
            href={href}
            className="group flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:ring-indigo-200"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {label}
              </p>
              <p className="mt-1.5 text-3xl font-extrabold text-gray-900">
                {value === undefined ? "—" : value}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#4f2eff] group-hover:underline">
                Open <ArrowRight className="h-3 w-3" />
              </span>
            </div>
            <div className={`rounded-xl p-3 ${color}`}>
              <Icon className="h-6 w-6" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
