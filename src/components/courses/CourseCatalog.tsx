"use client";

import Link from "next/link";
import { useState } from "react";
import { CourseIcon } from "@/components/courses/CourseIcon";
import type { Course, CourseCategory } from "@/types/database";

export function CourseCatalog({
  courses,
  categories,
}: {
  courses: Course[];
  categories: CourseCategory[];
}) {
  const [selected, setSelected] = useState("ALL");

  const tabs = [
    "ALL",
    ...Array.from(
      new Set([
        ...categories.map((c) => c.name.toUpperCase()),
        ...courses.map((c) => c.course_type.toUpperCase()),
      ])
    ),
  ];

  const filtered =
    selected === "ALL"
      ? courses
      : courses.filter(
          (c) =>
            c.course_type.toUpperCase() === selected ||
            c.category?.name.toUpperCase() === selected
        );

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter courses by category"
        className="course-filter-row mb-10 md:mb-12"
      >
        {tabs.map((tab) => {
          const active = selected === tab;
          return (
            <button
              key={tab}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(tab)}
              className={`min-h-[38px] rounded-md px-5 py-2 text-[13px] font-semibold tracking-wide transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                active
                  ? "bg-orange-500 text-white shadow-sm"
                  : "bg-[#eaedf2] text-gray-700 hover:bg-[#dfe4ec] hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Clean Course Card Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center text-gray-600">
          No courses found in this category yet.
        </div>
      ) : (
        <div className="course-card-grid">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="course-showcase-card group rounded-xl border border-gray-100 bg-[#f8f9fb] px-6 py-8 text-center shadow-[0_6px_22px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:border-orange-200/80 hover:bg-white hover:shadow-[0_14px_34px_rgba(194,65,12,0.12)]"
            >
              <div className="flex h-16 w-16 items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <CourseIcon
                  logoUrl={course.logo_url}
                  iconName={course.icon_name}
                  slug={course.slug}
                  color={course.badge_color}
                  alt={`${course.name} logo`}
                  size={48}
                />
              </div>

              <h2 className="text-lg font-extrabold leading-snug text-gray-900 md:text-[19px]">
                {course.name}
              </h2>

              <p className="line-clamp-3 max-w-[28ch] text-[13px] leading-relaxed text-gray-600">
                {course.short_description ||
                  course.tagline ||
                  course.full_description}
              </p>

              <footer className="flex w-full items-end justify-center pt-3">
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-flex min-w-[136px] items-center justify-center rounded-md bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                  {course.cta_text || "Apply Now"}
                </Link>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
