"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CourseIcon } from "@/components/courses/CourseIcon";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";
import type { Course } from "@/types/database";

export function CourseShowcase({ courses }: { courses: Course[] }) {
  const {
    index: activeSlide,
    setIndex: setActiveSlide,
    prev,
    next,
    pauseHandlers,
  } = useMobileAutoScroll(courses.length, {
    intervalMs: 2000,
    maxWidthPx: 639,
  });

  if (!courses.length) return null;

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-10">
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-orange-500 md:text-4xl">
            Choose the Programme <br className="sm:hidden" />
            That Fits Your Journey
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#c2410c] to-[#f9d632]" />
        </div>

        {/* Mobile-first auto-scrolling single card carousel */}
        <div className="relative mx-auto max-w-sm sm:hidden" {...pauseHandlers}>
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {courses.map((course) => (
                <div key={course.id} className="w-full shrink-0 px-1 py-1">
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>

          {courses.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous programme"
                className="absolute -left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-orange-500 shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next programme"
                className="absolute -right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-orange-500 shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="mt-5 flex items-center justify-center gap-2">
                {courses.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${c.name}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeSlide
                        ? "w-6 bg-orange-500"
                        : "w-2.5 bg-orange-200"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Tablet & Desktop classic static grid (no continuous scroll) */}
        <div className="hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex h-full flex-col items-center justify-between rounded-2xl border border-gray-100 bg-[#f8f9fb] px-6 py-8 text-center shadow-[0_6px_22px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-orange-200 hover:bg-white hover:shadow-[0_14px_34px_rgba(194,65,12,0.12)]">
      <div className="flex flex-col items-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center transition-transform duration-200 group-hover:scale-110">
          <CourseIcon
            logoUrl={course.logo_url}
            iconName={course.icon_name}
            slug={course.slug}
            color={course.badge_color}
            alt={`${course.name} logo`}
            size={48}
          />
        </div>

        <h3 className="text-lg font-extrabold leading-snug text-gray-900 md:text-[19px]">
          {course.name}
        </h3>

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-gray-600 sm:text-[13px]">
          {course.short_description || course.tagline}
        </p>
      </div>

      <div className="mt-6 flex w-full justify-center">
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex min-w-[136px] items-center justify-center rounded-md bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          {course.cta_text || "Apply Now"}
        </Link>
      </div>
    </article>
  );
}
