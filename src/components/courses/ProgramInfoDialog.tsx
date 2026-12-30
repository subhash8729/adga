"use client";

import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  IndianRupee,
  Sparkles,
} from "lucide-react";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import {
  PAPER_DETAILS,
  formatINR,
  getSavings,
  type CoursePricingConfig,
  type DeliveryMode,
  type PaperDetail,
  type ProgramOption,
} from "@/lib/course-pricing";

export type InfoModalTarget =
  | { type: "option"; option: ProgramOption; modes: DeliveryMode[]; courseName: string }
  | { type: "paper"; paper: PaperDetail }
  | { type: "course"; config: CoursePricingConfig };

interface ProgramInfoDialogProps {
  target: InfoModalTarget | null;
  onClose: () => void;
  onSelectOption?: (optionId: string) => void;
}

export function ProgramInfoDialog({
  target,
  onClose,
  onSelectOption,
}: ProgramInfoDialogProps) {
  if (!target) {
    return (
      <AccessibleDialog open={false} onClose={onClose} title="Course Details">
        <div />
      </AccessibleDialog>
    );
  }

  if (target.type === "paper") {
    const { paper } = target;
    return (
      <AccessibleDialog
        open
        onClose={onClose}
        title={`${paper.code} — ${paper.fullName}`}
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-[#9a3412]">
              {paper.level}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              <Clock className="h-3.5 w-3.5 text-orange-500" />
              {paper.examFormat}
            </span>
          </div>

          <div className="rounded-xl bg-[#fdf9ea] p-4 ring-1 ring-[#efe3be]">
            <h2 className="text-sm font-bold text-[#9a3412]">
              What is this paper about?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-700">
              {paper.overview}
            </p>
          </div>

          <div>
            <h2 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-gray-900">
              <GraduationCap className="h-4 w-4 text-orange-500" />
              Key Syllabus Topics
            </h2>
            <ul className="space-y-2">
              {paper.keyTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2 rounded-lg border border-gray-100 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Got it
            </button>
          </div>
        </div>
      </AccessibleDialog>
    );
  }

  if (target.type === "option") {
    const { option, modes, courseName } = target;
    const singlePaper =
      option.paperCodes.length === 1 ? PAPER_DETAILS[option.paperCodes[0]] : null;
    const includedPapers = option.paperCodes
      .map((code) => PAPER_DETAILS[code])
      .filter(Boolean);

    return (
      <AccessibleDialog
        open
        onClose={onClose}
        title={option.fullTitle}
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-[#9a3412]">
              {option.category}
            </span>
            {option.isBundle && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" />
                Bundle Savings
              </span>
            )}
            {option.durationNote && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                <Clock className="h-3.5 w-3.5 text-orange-500" />
                {option.durationNote}
              </span>
            )}
          </div>

          <div className="rounded-xl bg-[#fdf9ea] p-4 ring-1 ring-[#efe3be]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9a3412]">
              {courseName}
            </p>
            <h2 className="mt-1 text-sm font-bold text-gray-900">
              What this course covers
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-700">
              {option.description}
            </p>
            {singlePaper && (
              <p className="mt-2.5 border-t border-[#efe3be] pt-2 text-xs font-medium text-gray-600">
                <strong>Exam Format:</strong> {singlePaper.examFormat}
              </p>
            )}
          </div>

          {/* Pricing Breakdown */}
          <div>
            <h2 className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-gray-900">
              <IndianRupee className="h-4 w-4 text-orange-500" />
              Fee Structure by Delivery Mode
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {modes.map((mode) => {
                const entry = option.prices[mode];
                if (!entry) {
                  return (
                    <div
                      key={mode}
                      className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-3.5 text-center"
                    >
                      <p className="text-xs font-semibold text-gray-500">{mode}</p>
                      <p className="mt-1 text-xs text-gray-400">Not available</p>
                    </div>
                  );
                }
                const saved = getSavings(entry);
                return (
                  <div
                    key={mode}
                    className="rounded-xl border border-orange-200 bg-orange-50/40 p-3.5 text-center"
                  >
                    <p className="text-xs font-semibold text-gray-700">{mode}</p>
                    {entry.originalPrice && entry.originalPrice > entry.price && (
                      <p className="mt-1 text-xs text-gray-400 line-through">
                        {formatINR(entry.originalPrice)}
                      </p>
                    )}
                    <p className="mt-0.5 text-lg font-extrabold text-[#9a3412]">
                      {formatINR(entry.price)}
                    </p>
                    {saved > 0 && (
                      <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                        Save {formatINR(saved)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Syllabus & Full Forms */}
          <div>
            <h2 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-gray-900">
              <BookOpen className="h-4 w-4 text-orange-500" />
              {singlePaper
                ? `Syllabus Topics — ${singlePaper.fullName}`
                : "Included Papers & Full Forms"}
            </h2>
            {singlePaper ? (
              <ul className="space-y-2">
                {singlePaper.keyTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 rounded-lg border border-gray-100 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-2.5">
                {includedPapers.map((p) => (
                  <div
                    key={p.code}
                    className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-gray-900">
                        {p.code} — {p.fullName}
                      </p>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-gray-600 ring-1 ring-gray-200">
                        {p.level}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                      {p.overview}
                    </p>
                  </div>
                ))}
                {option.syllabus.some((s) =>
                  s.toLowerCase().includes("optional")
                ) && (
                  <div className="rounded-xl border border-amber-200 bg-[#fdf9ea] p-3.5">
                    <p className="text-sm font-bold text-gray-900">
                      Optional Papers (Choose 2 of 3)
                    </p>
                    <p className="mt-1 text-xs text-gray-700">
                      <strong>AFM</strong> — Advanced Financial Management •{" "}
                      <strong>AAA</strong> — Advanced Audit &amp; Assurance •{" "}
                      <strong>ATX</strong> — Advanced Taxation
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Close
            </button>
            {onSelectOption && (
              <button
                type="button"
                onClick={() => {
                  onSelectOption(option.id);
                  onClose();
                }}
                className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
              >
                Select {option.shortLabel || option.label}
              </button>
            )}
          </div>
        </div>
      </AccessibleDialog>
    );
  }

  // target.type === "course"
  const { config } = target;
  return (
    <AccessibleDialog
      open
      onClose={onClose}
      title={config.name}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-[#9a3412]">
            {config.badge}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
            <Clock className="h-3.5 w-3.5 text-orange-500" />
            {config.durationSummary}
          </span>
          <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
            {config.deliveryModeLabel}
          </span>
        </div>

        <div className="rounded-xl bg-[#fdf9ea] p-4 ring-1 ring-[#efe3be]">
          <h2 className="text-sm font-bold text-[#9a3412]">
            About {config.shortName}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-700">
            {config.overview}
          </p>
        </div>

        {/* Highlights */}
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {config.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 ring-1 ring-gray-100"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Complete Price Matrix */}
        <div>
          <h2 className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-gray-900">
            <IndianRupee className="h-4 w-4 text-orange-500" />
            Complete Fee Structure
          </h2>
          <div className="responsive-table-wrapper rounded-xl border border-gray-200">
            <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
              <thead className="bg-[#fdf9ea] text-[#9a3412]">
                <tr>
                  <th className="px-3.5 py-2.5 font-bold">Level / Paper</th>
                  {config.deliveryModes.map((m) => (
                    <th key={m} className="px-3.5 py-2.5 text-right font-bold">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {config.optionGroups.flatMap((g) =>
                  g.options.map((opt) => (
                    <tr key={opt.id} className="hover:bg-orange-50/30">
                      <td className="px-3.5 py-2.5">
                        <p className="font-semibold text-gray-900">
                          {opt.label}
                          {opt.isBundle && (
                            <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                              Bundle
                            </span>
                          )}
                        </p>
                        {opt.fullTitle !== opt.label && (
                          <p className="text-[11px] text-gray-500">
                            {opt.fullTitle}
                          </p>
                        )}
                      </td>
                      {config.deliveryModes.map((m) => {
                        const entry = opt.prices[m];
                        return (
                          <td
                            key={m}
                            className="whitespace-nowrap px-3.5 py-2.5 text-right"
                          >
                            {entry ? (
                              <div>
                                {entry.originalPrice &&
                                  entry.originalPrice > entry.price && (
                                    <span className="mr-1.5 text-[11px] text-gray-400 line-through">
                                      {formatINR(entry.originalPrice)}
                                    </span>
                                  )}
                                <span className="font-bold text-gray-900">
                                  {formatINR(entry.price)}
                                </span>
                              </div>
                            ) : (
                              <span className="text-gray-300">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Full Syllabus Reference */}
        <div>
          <h2 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-gray-900">
            <GraduationCap className="h-4 w-4 text-orange-500" />
            {config.syllabusHeadingDefault}
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {config.defaultSyllabus.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-orange-100 bg-orange-50/40 px-3 py-2 text-xs font-medium text-gray-800"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-gray-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Close
          </button>
          <Link
            href={`/courses/${config.slug}`}
            onClick={onClose}
            className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            Open {config.shortName} &amp; Select Options
          </Link>
        </div>
      </div>
    </AccessibleDialog>
  );
}
