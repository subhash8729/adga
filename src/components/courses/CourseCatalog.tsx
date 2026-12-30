"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { HelpCircle } from "lucide-react";
import { CourseIcon } from "@/components/courses/CourseIcon";
import { ProgramOptionsSelector } from "@/components/courses/ProgramOptionsSelector";
import {
  ProgramInfoDialog,
  type InfoModalTarget,
} from "@/components/courses/ProgramInfoDialog";
import {
  COURSE_PRICING_CONFIGS,
  formatINR,
  getCoursePricingConfig,
  getPriceRangeLabel,
  getSavings,
} from "@/lib/course-pricing";
import type { Course, CourseCategory } from "@/types/database";

export function CourseCatalog({
  courses,
  categories,
}: {
  courses: Course[];
  categories: CourseCategory[];
}) {
  const [selected, setSelected] = useState("ALL");
  const [activeProgramSlug, setActiveProgramSlug] = useState("explorer");
  const [infoTarget, setInfoTarget] = useState<InfoModalTarget | null>(null);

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

  const activeProgramConfig =
    COURSE_PRICING_CONFIGS.find((c) => c.slug === activeProgramSlug) ??
    COURSE_PRICING_CONFIGS[3];

  const gemsCfg = getCoursePricingConfig("gems")!;
  const eliteCfg = getCoursePricingConfig("elite")!;
  const championCfg = getCoursePricingConfig("champion")!;
  const explorerCfg = getCoursePricingConfig("explorer")!;
  const caCfg = getCoursePricingConfig("ca-foundation")!;

  return (
    <div className="space-y-16">
      {/* Category Filters & Perfectly Aligned Course Cards */}
      <div>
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
                className={`min-h-[38px] rounded-md px-5 py-2 text-[13px] font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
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

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center text-gray-600">
            No courses found.
          </div>
        ) : (
          <div key={selected} className="course-card-grid">
            {filtered.map((course, idx) => {
              const pricingCfg = getCoursePricingConfig(course.slug);
              const priceRange = getPriceRangeLabel(course.slug);

              return (
                <article
                  key={course.id}
                  style={{ "--stagger": idx } as CSSProperties}
                  className="course-showcase-card course-card-enter group relative rounded-2xl border border-gray-100 bg-[#f8f9fb] px-6 py-7 text-center shadow-[0_6px_22px_rgba(15,23,42,0.06)] transition-[transform,box-shadow,border-color,background-color] duration-250 hover:-translate-y-1.5 hover:border-orange-200/80 hover:bg-white hover:shadow-[0_16px_36px_rgba(194,65,12,0.12)]"
                >
                  {pricingCfg && (
                    <button
                      type="button"
                      onClick={() =>
                        setInfoTarget({ type: "course", config: pricingCfg })
                      }
                      aria-label={`Details and syllabus for ${course.name}`}
                      title={`Details & syllabus`}
                      className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-orange-200/80 bg-white text-xs font-bold text-[#9a3412] shadow-xs transition-all duration-200 hover:scale-110 hover:border-orange-400 hover:bg-orange-50 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                    >
                      ?
                    </button>
                  )}

                  {/* Row 1: Icon */}
                  <div className="flex h-16 w-16 items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <CourseIcon
                      logoUrl={course.logo_url}
                      iconName={course.icon_name}
                      slug={course.slug}
                      color={course.badge_color}
                      alt={`${course.name} logo`}
                      size={48}
                    />
                  </div>

                  {/* Row 2: Title */}
                  <h2 className="text-lg font-extrabold leading-snug text-gray-900 md:text-[19px]">
                    {course.name}
                  </h2>

                  {/* Row 3: Description (absorbs variable height via subgrid) */}
                  <p className="line-clamp-2 max-w-[26ch] text-[13px] leading-relaxed text-gray-600">
                    {course.short_description || course.tagline}
                  </p>

                  {/* Row 4: Price Pill — aligned uniformly above the button on EVERY card */}
                  <div className="self-end pt-2">
                    {priceRange ? (
                      <span className="inline-flex items-center rounded-full border border-[#efe3be] bg-[#fdf9ea] px-3.5 py-1 text-xs font-bold tabular-nums text-[#9a3412] transition-colors duration-200 group-hover:border-orange-300 group-hover:bg-orange-50">
                        {priceRange}
                      </span>
                    ) : (
                      <span className="sr-only">Enquire for fees</span>
                    )}
                  </div>

                  {/* Row 5: Action Button — consistent gap below price on EVERY card */}
                  <footer className="flex w-full items-end justify-center">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex min-w-[140px] items-center justify-center rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange-600 hover:shadow-md active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                    >
                      {course.cta_text || "Apply Now"}
                    </Link>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Configurator (Warm Cream Card from Screenshot) */}
      <section aria-labelledby="program-selector-heading" className="scroll-mt-24">
        <div className="mb-6 text-center">
          <h2
            id="program-selector-heading"
            className="text-2xl font-extrabold text-gray-900 md:text-3xl"
          >
            Fees &amp; <span className="text-orange-500">Options</span>
          </h2>
          <p className="mt-1.5 text-sm text-gray-500">
            Tap any option to see its price, or <span className="font-bold text-[#9a3412]">?</span> for syllabus.
          </p>
        </div>

        {/* Program Switcher Tabs */}
        <div
          role="group"
          aria-label="Choose program"
          className="mb-6 flex flex-wrap justify-center gap-2"
        >
          {COURSE_PRICING_CONFIGS.map((cfg) => {
            const active = activeProgramSlug === cfg.slug;
            return (
              <button
                key={cfg.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveProgramSlug(cfg.slug)}
                className={`rounded-full px-5 py-2 text-xs font-bold tracking-wide transition-all duration-200 active:scale-[0.96] sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                  active
                    ? "bg-[#9a3412] text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50 hover:text-[#9a3412]"
                }`}
              >
                {cfg.shortName}
              </button>
            );
          })}
        </div>

        <div key={activeProgramConfig.slug} className="panel-enter mx-auto max-w-5xl">
          <ProgramOptionsSelector
            config={activeProgramConfig}
            defaultSelectedOptionId={
              activeProgramConfig.slug === "explorer" ? "atx" : null
            }
          />
        </div>
      </section>

      {/* Clean, Minimal Price Comparison Tables */}
      <section aria-labelledby="all-prices-heading" className="space-y-8">
        <div className="text-center">
          <h2
            id="all-prices-heading"
            className="text-2xl font-extrabold text-gray-900 md:text-3xl"
          >
            All Course <span className="text-orange-500">Prices</span>
          </h2>
        </div>

        {/* Full ACCA Programs Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {[gemsCfg, eliteCfg, championCfg].map((cfg, idx) => (
            <div
              key={cfg.slug}
              style={{ "--stagger": idx } as CSSProperties}
              className="course-card-enter flex flex-col overflow-hidden rounded-2xl border border-[#efe3be] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#efe3be] bg-[#fdf9ea] px-5 py-3.5">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900">
                    {cfg.shortName}
                  </h3>
                  <p className="text-[11px] font-medium text-[#9a3412]">
                    {cfg.badge}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInfoTarget({ type: "course", config: cfg })}
                  aria-label={`Details for ${cfg.name}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-white text-xs font-bold text-[#9a3412] transition-all duration-200 hover:scale-110 hover:bg-orange-50"
                >
                  ?
                </button>
              </div>

              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-gray-100 bg-gray-50/70 text-gray-500">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Level</th>
                      {cfg.deliveryModes.map((m) => (
                        <th
                          key={m}
                          className="whitespace-nowrap px-3 py-2.5 text-right font-semibold"
                        >
                          {m}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cfg.optionGroups[0].options.map((opt) => (
                      <tr key={opt.id} className="transition-colors hover:bg-orange-50/30">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-gray-900">
                              {opt.label}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setInfoTarget({
                                  type: "option",
                                  option: opt,
                                  modes: cfg.deliveryModes,
                                  courseName: cfg.name,
                                })
                              }
                              aria-label={`Syllabus for ${opt.fullTitle}`}
                              className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-200 text-[10px] font-bold text-gray-500 transition hover:scale-110 hover:border-orange-300 hover:bg-orange-50 hover:text-[#9a3412]"
                            >
                              ?
                            </button>
                          </div>
                        </td>
                        {cfg.deliveryModes.map((m) => {
                          const entry = opt.prices[m];
                          if (!entry) {
                            return (
                              <td key={m} className="px-3 py-3 text-right text-gray-300">
                                —
                              </td>
                            );
                          }
                          return (
                            <td
                              key={m}
                              className="whitespace-nowrap px-3 py-3 text-right tabular-nums"
                            >
                              {entry.originalPrice &&
                                entry.originalPrice > entry.price && (
                                  <div className="text-[11px] text-gray-400 line-through">
                                    {formatINR(entry.originalPrice)}
                                  </div>
                                )}
                              <div className="font-bold text-[#9a3412]">
                                {formatINR(entry.price)}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-gray-100 bg-gray-50/50 px-5 py-2.5 text-right">
                <Link
                  href={`/courses/${cfg.slug}`}
                  className="text-xs font-bold text-orange-500 transition hover:text-orange-600 hover:underline"
                >
                  Apply →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Explorer Paper-Wise Fee Table */}
        <div className="overflow-hidden rounded-2xl border border-[#efe3be] bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-[#efe3be] bg-[#fdf9ea] px-6 py-3.5">
            <div>
              <h3 className="text-base font-extrabold text-gray-900">
                EXPLORER <span className="font-medium text-gray-500">— Paper-Wise</span>
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                setInfoTarget({ type: "course", config: explorerCfg })
              }
              className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold text-[#9a3412] transition hover:bg-orange-50"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Details
            </button>
          </div>

          <div className="responsive-table-wrapper">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-2.5 font-semibold">Paper / Bundle</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Live Online</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Live Recorded</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Offline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {explorerCfg.optionGroups.flatMap((group) => [
                  <tr key={`${group.id}-hdr`} className="bg-orange-50/40">
                    <td
                      colSpan={4}
                      className="px-5 py-2 text-[11px] font-bold uppercase tracking-wide text-[#9a3412]"
                    >
                      {group.title}
                      {group.subtitle && (
                        <span className="ml-1.5 font-normal normal-case text-gray-500">
                          {group.subtitle}
                        </span>
                      )}
                    </td>
                  </tr>,
                  ...group.options.map((opt) => (
                    <tr key={opt.id} className="transition-colors hover:bg-orange-50/25">
                      <td className="px-5 py-2.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-900">
                            {opt.label}
                          </span>
                          {opt.isBundle && (
                            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                              Bundle
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setInfoTarget({
                                type: "option",
                                option: opt,
                                modes: explorerCfg.deliveryModes,
                                courseName: explorerCfg.name,
                              })
                            }
                            aria-label={`Full details for ${opt.fullTitle}`}
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-white text-[10px] font-bold text-[#9a3412] transition hover:scale-110 hover:bg-orange-50"
                          >
                            ?
                          </button>
                        </div>
                      </td>
                      {explorerCfg.deliveryModes.map((mode) => {
                        const entry = opt.prices[mode];
                        if (!entry) {
                          return (
                            <td key={mode} className="px-4 py-2.5 text-right text-gray-300">
                              —
                            </td>
                          );
                        }
                        const saved = getSavings(entry);
                        return (
                          <td
                            key={mode}
                            className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums"
                          >
                            {entry.originalPrice &&
                              entry.originalPrice > entry.price && (
                                <span className="mr-1.5 text-[11px] text-gray-400 line-through">
                                  {formatINR(entry.originalPrice)}
                                </span>
                              )}
                            <span className="font-bold text-gray-900">
                              {formatINR(entry.price)}
                            </span>
                            {saved > 0 && (
                              <span className="ml-1.5 hidden rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 sm:inline-block">
                                -{formatINR(saved)}
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  )),
                ])}
              </tbody>
            </table>
          </div>
        </div>

        {/* CA Foundation Flat Fee Strip */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#efe3be] bg-[#fdf9ea] px-6 py-4 transition-shadow duration-200 hover:shadow-md sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              {caCfg.name} <span className="font-medium text-gray-500">— 4 Papers · Online</span>
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xl font-extrabold tabular-nums text-[#9a3412]">
              ₹25,000
            </span>
            <button
              type="button"
              onClick={() => setInfoTarget({ type: "course", config: caCfg })}
              aria-label="Details and syllabus for CA Foundation"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-200 bg-white text-xs font-bold text-[#9a3412] transition-all duration-200 hover:scale-110 hover:bg-orange-50"
            >
              ?
            </button>
            <Link
              href="/courses/ca-foundation"
              className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.97]"
            >
              View Details
            </Link>
          </div>
        </div>
      </section>

      <ProgramInfoDialog
        target={infoTarget}
        onClose={() => setInfoTarget(null)}
      />
    </div>
  );
}
