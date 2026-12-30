import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  HelpCircle,
  IndianRupee,
  Monitor,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { CourseEnquiryButton } from "@/components/forms/CourseEnquiryButton";
import { ProgramOptionsSelector } from "@/components/courses/ProgramOptionsSelector";
import { CourseIcon } from "@/components/courses/CourseIcon";
import { getCourseBySlug, getPublishedCourses } from "@/services/public-data";
import {
  getCoursePricingConfig,
  getPriceRangeLabel,
} from "@/lib/course-pricing";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const courses = await getPublishedCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getCourseBySlug(slug);
  if (!result) return { title: "Course Not Found" };
  const { course } = result;
  return buildPageMetadata({
    title: course.seo_title || `${course.name} | ${SITE_NAME}`,
    description:
      course.seo_description ||
      course.short_description ||
      `Explore ${course.name} at ${SITE_NAME}.`,
    path: `/courses/${course.slug}`,
    ogImage: course.image_url || "/assets/course-acca.jpeg",
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getCourseBySlug(slug);
  if (!result) notFound();

  const { course, batches } = result;
  const pricingConfig = getCoursePricingConfig(course.slug);
  const priceRangeLabel = getPriceRangeLabel(course.slug);
  const displayFaqs =
    pricingConfig && pricingConfig.faqs.length > 0
      ? pricingConfig.faqs
      : course.faqs ?? [];

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.full_description || course.short_description,
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      sameAs: SITE_URL,
    },
    ...(course.learning_mode ? { courseMode: course.learning_mode } : {}),
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: course.name, path: `/courses/${course.slug}` },
  ]);

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/60 px-4 py-12 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/courses"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-orange-500 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all courses
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <CourseIcon
                  logoUrl={course.logo_url}
                  iconName={pricingConfig?.iconKey ?? course.icon_name}
                  slug={course.slug}
                  color={course.badge_color}
                  alt={`${course.name} icon`}
                  size={34}
                />
                <span
                  className="inline-block rounded-full px-3.5 py-1 text-xs font-bold text-white"
                  style={{ backgroundColor: course.badge_color || "#c2410c" }}
                >
                  {course.course_type}
                </span>
                {pricingConfig && (
                  <span className="inline-block rounded-full border border-[#efe3be] bg-[#fdf9ea] px-3 py-1 text-xs font-semibold text-[#9a3412]">
                    {pricingConfig.badge}
                  </span>
                )}
              </div>
              <h1 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
                {course.name}
              </h1>
              {course.tagline && (
                <p className="mt-2 text-sm font-semibold text-orange-500">
                  {course.tagline}
                </p>
              )}
              <p className="mt-4 text-base leading-relaxed text-gray-700">
                {course.short_description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.learning_mode && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-gray-100">
                    <Monitor className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-gray-500">
                        Mode
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {course.learning_mode}
                      </p>
                    </div>
                  </div>
                )}
                {course.duration && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-gray-100">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-gray-500">
                        Duration
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {course.duration}
                      </p>
                    </div>
                  </div>
                )}
                {priceRangeLabel && (
                  <a
                    href="#program-options"
                    className="flex items-start gap-2.5 rounded-xl bg-[#fdf9ea] p-3.5 shadow-sm ring-1 ring-[#efe3be] transition hover:ring-orange-300 sm:col-span-2"
                  >
                    <IndianRupee className="mt-0.5 h-5 w-5 shrink-0 text-[#9a3412]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-[#9a3412]">
                        Fees
                      </p>
                      <p className="text-sm font-bold tabular-nums text-gray-900">
                        {priceRangeLabel}
                      </p>
                    </div>
                  </a>
                )}
                {course.batch_start_text && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-gray-100 sm:col-span-2">
                    <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-gray-500">
                        Batch Info
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {course.batch_start_text}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {pricingConfig ? (
                  <a
                    href="#program-options"
                    className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-orange-600"
                  >
                    Select Options &amp; Fees
                  </a>
                ) : (
                  <CourseEnquiryButton
                    courseName={course.name}
                    label={course.enquiry_button_text || "Enquire Now"}
                  />
                )}
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center rounded-lg border border-orange-300 bg-white px-6 py-3 text-sm font-semibold text-orange-500 transition hover:bg-orange-50"
                >
                  Book Free Demo
                </Link>
              </div>
              {course.fee_summary &&
                !course.fee_summary.toLowerCase().includes("enquire for fee") && (
                  <p className="mt-3 text-xs font-medium text-gray-500">
                    {course.fee_summary}
                  </p>
                )}
            </div>

            <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-orange-100">
              <Image
                src={course.image_url || "/assets/course-acca.jpeg"}
                alt={course.name}
                width={800}
                height={560}
                priority
                className="h-auto w-full object-cover"
                unoptimized={Boolean(course.image_url?.startsWith("http"))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl space-y-12 px-4 py-14 md:px-10">
        {/* About the Program */}
        {course.full_description && (
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-2xl font-bold text-orange-500">
              About the Program
            </h2>
            <p className="mt-4 leading-relaxed text-gray-700 whitespace-pre-line">
              {course.full_description}
            </p>
            {course.study_cycle && (
              <p className="mt-4 text-sm text-gray-600">
                <strong>Study Cycle:</strong> {course.study_cycle}
              </p>
            )}
          </div>
        )}

        {/* Interactive Select Your Program Options & Pricing Card */}
        {pricingConfig && (
          <div id="program-options" className="scroll-mt-28">
            <ProgramOptionsSelector config={pricingConfig} />
            {pricingConfig.comparisonNote && (
              <p className="mt-3 text-center text-xs font-medium text-gray-500">
                {pricingConfig.comparisonNote}
              </p>
            )}
          </div>
        )}

        {/* Highlights & Features */}
        {(course.benefits.length > 0 || course.features.length > 0) && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {course.benefits.length > 0 && (
              <div className="rounded-2xl bg-orange-50/50 p-7 ring-1 ring-orange-100">
                <h2 className="text-xl font-bold text-gray-900">
                  Key Highlights & Benefits
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-gray-700">
                  {course.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {course.features.length > 0 && (
              <div className="rounded-2xl bg-gray-50 p-7 ring-1 ring-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  Program Features
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-gray-700">
                  {course.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Upcoming Batches */}
        {batches.length > 0 && (
          <div>
            <h2 className="mb-5 text-2xl font-bold text-gray-900">
              Available Batches & Timings
            </h2>
            <div className="responsive-table-wrapper rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-orange-500 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Batch</th>
                    <th className="px-4 py-3 font-semibold">Mode</th>
                    <th className="px-4 py-3 font-semibold">Location</th>
                    <th className="px-4 py-3 font-semibold">Start Date</th>
                    <th className="px-4 py-3 font-semibold">Timing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {batches.map((b) => (
                    <tr key={b.id} className="hover:bg-orange-50/30">
                      <td className="px-4 py-3 font-semibold text-gray-900">
                        {b.batch_name}
                      </td>
                      <td className="px-4 py-3">{b.learning_mode}</td>
                      <td className="px-4 py-3">{b.location || "—"}</td>
                      <td className="px-4 py-3">{formatDate(b.start_date)}</td>
                      <td className="px-4 py-3">
                        {b.timing || b.schedule_days || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Weekly Schedule Table */}
        {course.schedule_rows && course.schedule_rows.length > 0 && (
          <div>
            <h2 className="mb-5 text-2xl font-bold text-gray-900">
              Weekly Class Schedule
            </h2>
            <div className="responsive-table-wrapper rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-orange-500 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Day(s)</th>
                    <th className="px-4 py-3 font-semibold">Time</th>
                    <th className="px-4 py-3 font-semibold">Subject</th>
                    <th className="px-4 py-3 font-semibold">Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {course.schedule_rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-orange-50/30">
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {row.days}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.time}</td>
                      <td className="px-4 py-3 font-semibold text-orange-500">
                        {row.subject}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{row.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Complete Syllabus (fallback when no pricing config is attached) */}
        {!pricingConfig && course.syllabus.length > 0 && (
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <GraduationCap className="h-6 w-6 text-orange-500" />
              Complete Syllabus
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {course.syllabus.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-orange-100 bg-orange-50/40 px-4 py-3 text-sm font-medium text-gray-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Eligibility & Placement */}
        {(course.eligibility || course.placement_info) && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {course.eligibility && (
              <div className="rounded-2xl bg-gray-50 p-7 ring-1 ring-gray-200">
                <h2 className="text-lg font-bold text-orange-500">
                  Eligibility
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  {course.eligibility}
                </p>
              </div>
            )}
            {course.placement_info && (
              <div className="rounded-2xl bg-[#f9d632]/20 p-7 ring-1 ring-yellow-300">
                <h2 className="text-lg font-bold text-gray-900">
                  Placement Support
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-800">
                  {course.placement_info}
                </p>
              </div>
            )}
          </div>
        )}

        {/* FAQs */}
        {displayFaqs.length > 0 && (
          <div>
            <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold text-gray-900">
              <HelpCircle className="h-6 w-6 text-orange-500" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {displayFaqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <summary className="cursor-pointer font-semibold text-gray-900 group-open:text-orange-500">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-700">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* Student Testimonials */}
        {pricingConfig && pricingConfig.testimonials.length > 0 && (
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold text-orange-500">
              <Quote className="h-6 w-6" aria-hidden="true" />
              What Students Say
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {pricingConfig.testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-xl border-l-4 border-orange-500 bg-gray-50 p-5"
                >
                  <p className="italic text-gray-800">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-3 text-sm font-semibold text-gray-700">
                    — {t.name}{" "}
                    <span className="font-normal text-gray-500">• {t.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Enquiry CTA */}
        <div className="rounded-3xl bg-[#c2410c] px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold text-yellow-300 md:text-3xl">
            Ready to join {course.name}?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/95">
            Speak with our academic counsellor for batch schedules, fee plans,
            exemptions, and scholarship eligibility.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CourseEnquiryButton
              courseName={course.name}
              label="Enquire Now"
              className="rounded-lg bg-white px-7 py-3 text-sm font-semibold text-orange-500 shadow hover:bg-orange-50"
            />
            <Link
              href="/consultation"
              className="rounded-lg border border-white px-7 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Book Free Demo
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
