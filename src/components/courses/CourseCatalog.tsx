"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock, Monitor } from "lucide-react";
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
      {/* Filter Pills */}
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {tabs.map((tab) => {
          const active = selected === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setSelected(tab)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-orange-500 text-white shadow"
                  : "border border-orange-200 bg-white text-gray-700 hover:border-orange-500 hover:text-orange-500"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center text-gray-600">
          No courses found in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-48 w-full bg-orange-50">
                <Image
                  src={course.image_url || "/assets/course-acca.jpeg"}
                  alt={course.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  unoptimized={Boolean(course.image_url?.startsWith("http"))}
                />
                <span
                  className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow"
                  style={{ backgroundColor: course.badge_color || "#c2410c" }}
                >
                  {course.course_type}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {course.name}
                  </h2>
                  {course.tagline && (
                    <p className="mt-1 text-xs font-semibold text-orange-500">
                      {course.tagline}
                    </p>
                  )}
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
                    {course.short_description || course.full_description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
                    {course.learning_mode && (
                      <span className="inline-flex items-center gap-1">
                        <Monitor className="h-3.5 w-3.5 text-orange-500" />
                        {course.learning_mode}
                      </span>
                    )}
                    {course.duration && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-orange-500" />
                        {course.duration}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    {course.cta_text || "View Details"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
