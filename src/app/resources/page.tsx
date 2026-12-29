import Link from "next/link";
import {
  BookOpen,
  Briefcase,
  Calendar,
  Download,
  FileText,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { getActiveResources } from "@/services/public-data";
import { formatBytes } from "@/lib/utils";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "ACCA Study Resources & Material | ADGA India",
  description:
    "Access free and premium ACCA study material, course schedules, placement brochures, and exam resources at Amit Dharaniya Global Academy.",
  path: "/resources",
});

const RESOURCE_CATEGORIES = [
  {
    name: "Study Guides",
    description: "Download subject-wise guides curated by our experts.",
    Icon: BookOpen,
  },
  {
    name: "Course Schedules",
    description: "Stay updated with the latest timetables & class calendars.",
    Icon: Calendar,
  },
  {
    name: "Placement Brochures",
    description: "Explore opportunities with our latest placement drives.",
    Icon: Briefcase,
  },
  {
    name: "Exam Resources",
    description: "Get access to practice papers & exam tips directly.",
    Icon: FileText,
  },
];

export default async function ResourcesPage() {
  const resources = await getActiveResources();

  return (
    <PublicShell>
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 text-center md:px-10">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
            Resources
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Everything You Need,{" "}
            <span className="text-orange-500">In One Place</span>
          </h1>
          <p className="mt-4 text-base text-gray-700 md:text-lg">
            Looking to download study guides, course schedules, or placement
            brochures? Our resource hub has you covered.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCE_CATEGORIES.map(({ name, description, Icon }) => {
            const catItems = resources.filter(
              (r) => r.category.toLowerCase() === name.toLowerCase()
            );
            const firstItem = catItems[0];

            return (
              <div
                key={name}
                className="flex flex-col justify-between rounded-2xl border border-orange-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{name}</h2>
                  <p className="mt-2 text-sm text-gray-600">{description}</p>
                </div>

                {firstItem ? (
                  <a
                    href={firstItem.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    Request Copy
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* All Uploaded Downloads */}
        {resources.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              All Available Downloads
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {resources.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-500">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 truncate text-base font-bold text-gray-900">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-gray-600">
                        {item.description}
                      </p>
                    )}
                    {item.file_size_bytes && (
                      <p className="mt-1 text-[11px] text-gray-400">
                        {formatBytes(item.file_size_bytes)}
                      </p>
                    )}
                  </div>
                  <a
                    href={item.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </PublicShell>
  );
}
