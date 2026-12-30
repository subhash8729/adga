"use client";

import Link from "next/link";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import {
  PAPER_DETAILS,
  formatINR,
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
  if (!target) return null;

  if (target.type === "paper") {
    const { paper } = target;
    return (
      <AccessibleDialog
        open
        onClose={onClose}
        title={`${paper.code} — ${paper.fullName}`}
        maxWidthClass="max-w-md"
      >
        <div className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-semibold text-[#9a3412]">
              {paper.level}
            </span>
            <span className="text-gray-500">{paper.examFormat}</span>
          </div>

          <p className="leading-relaxed text-gray-700">{paper.overview}</p>

          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-gray-500">
              Syllabus
            </p>
            <ul className="space-y-1 text-xs leading-relaxed text-gray-700">
              {paper.keyTopics.map((topic) => (
                <li key={topic} className="flex gap-2">
                  <span className="text-orange-500">•</span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AccessibleDialog>
    );
  }

  if (target.type === "option") {
    const { option, modes } = target;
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
        maxWidthClass="max-w-md"
      >
        <div className="space-y-3.5 text-sm">
          <p className="leading-relaxed text-gray-700">{option.description}</p>

          {/* Compact inline fee pills */}
          <div className="flex flex-wrap gap-2 rounded-xl bg-[#fdf9ea] p-3 ring-1 ring-[#efe3be]">
            {modes.map((mode) => {
              const entry = option.prices[mode];
              if (!entry) return null;
              return (
                <div
                  key={mode}
                  className="min-w-[92px] flex-1 rounded-lg bg-white px-2.5 py-1.5 text-center ring-1 ring-gray-100"
                >
                  <p className="text-[10px] font-medium text-gray-500">{mode}</p>
                  {entry.originalPrice && entry.originalPrice > entry.price && (
                    <p className="text-[10px] tabular-nums text-gray-400 line-through">
                      {formatINR(entry.originalPrice)}
                    </p>
                  )}
                  <p className="text-xs font-extrabold tabular-nums text-[#9a3412]">
                    {formatINR(entry.price)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Compact syllabus */}
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-gray-500">
              Syllabus
            </p>
            {singlePaper ? (
              <ul className="space-y-1 text-xs leading-relaxed text-gray-700">
                {singlePaper.keyTopics.map((topic) => (
                  <li key={topic} className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {includedPapers.map((p) => (
                  <span
                    key={p.code}
                    className="rounded-md bg-gray-100 px-2 py-1 text-[11px] font-medium text-gray-800"
                  >
                    <strong>{p.code}</strong> · {p.fullName}
                  </span>
                ))}
                {option.syllabus.some((s) =>
                  s.toLowerCase().includes("optional")
                ) && (
                  <span className="rounded-md bg-orange-50 px-2 py-1 text-[11px] font-medium text-[#9a3412]">
                    AFM / AAA / ATX
                  </span>
                )}
              </div>
            )}
          </div>

          {onSelectOption && (
            <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectOption(option.id);
                  onClose();
                }}
                className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-600"
              >
                Select
              </button>
            </div>
          )}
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
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-3.5 text-sm">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-semibold text-[#9a3412]">
            {config.badge}
          </span>
          <span className="text-gray-500">{config.durationSummary}</span>
        </div>

        {/* Compact price table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#fdf9ea] text-[#9a3412]">
              <tr>
                <th className="px-3 py-2 font-bold">Option</th>
                {config.deliveryModes.map((m) => (
                  <th key={m} className="whitespace-nowrap px-2.5 py-2 text-right font-bold">
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {config.optionGroups.flatMap((g) =>
                g.options.map((opt) => (
                  <tr key={opt.id}>
                    <td className="px-3 py-1.5 font-medium text-gray-900">
                      {opt.label}
                    </td>
                    {config.deliveryModes.map((m) => {
                      const entry = opt.prices[m];
                      return (
                        <td
                          key={m}
                          className="whitespace-nowrap px-2.5 py-1.5 text-right tabular-nums"
                        >
                          {entry ? (
                            <span className="font-bold text-gray-900">
                              {formatINR(entry.price)}
                            </span>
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

        {/* Compact syllabus chips */}
        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-gray-500">
            Syllabus
          </p>
          <div className="flex flex-wrap gap-1.5">
            {config.defaultSyllabus.map((item) => (
              <span
                key={item}
                className="rounded-md bg-gray-100 px-2 py-1 text-[11px] font-medium text-gray-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3.5 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100"
          >
            Close
          </button>
          <Link
            href={`/courses/${config.slug}`}
            onClick={onClose}
            className="rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-600"
          >
            Open {config.shortName}
          </Link>
        </div>
      </div>
    </AccessibleDialog>
  );
}
