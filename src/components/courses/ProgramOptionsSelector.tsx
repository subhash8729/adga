"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  IndianRupee,
  Tag,
} from "lucide-react";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { BookDemoForm } from "@/components/forms/BookDemoForm";
import {
  ProgramInfoDialog,
  type InfoModalTarget,
} from "@/components/courses/ProgramInfoDialog";
import {
  PAPER_DETAILS,
  formatINR,
  getAllOptions,
  getSavings,
  type CoursePricingConfig,
  type DeliveryMode,
  type PriceEntry,
  type ProgramOption,
} from "@/lib/course-pricing";

interface ProgramOptionsSelectorProps {
  config: CoursePricingConfig;
  showDynamicSyllabus?: boolean;
  defaultSelectedOptionId?: string | null;
  defaultSelectedMode?: DeliveryMode | null;
}

export function ProgramOptionsSelector({
  config,
  showDynamicSyllabus = true,
  defaultSelectedOptionId = null,
  defaultSelectedMode = null,
}: ProgramOptionsSelectorProps) {
  const allOptions = useMemo(() => getAllOptions(config), [config]);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    defaultSelectedOptionId
  );
  const [selectedMode, setSelectedMode] = useState<DeliveryMode | null>(
    defaultSelectedMode
  );
  const [infoTarget, setInfoTarget] = useState<InfoModalTarget | null>(null);

  // Referral toggle state
  const [showReferral, setShowReferral] = useState(false);
  const [referralInput, setReferralInput] = useState("");
  const [appliedReferral, setAppliedReferral] = useState<string | null>(null);
  const [referralMsg, setReferralMsg] = useState<string | null>(null);

  // Terms & Apply modal
  const [applyOpen, setApplyOpen] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);

  const selectedOption = useMemo(
    () => allOptions.find((o) => o.id === selectedOptionId) ?? null,
    [allOptions, selectedOptionId]
  );

  const activePriceEntry: PriceEntry | null = useMemo(() => {
    if (!selectedOption || !selectedMode) return null;
    return selectedOption.prices[selectedMode] ?? null;
  }, [selectedOption, selectedMode]);

  const activeSavings = getSavings(activePriceEntry);
  const canApply = Boolean(selectedOption && selectedMode && activePriceEntry);

  function getOptionDisplayPrice(opt: ProgramOption): {
    entry: PriceEntry | null;
    prefix: string;
    modeHint: string | null;
  } {
    if (selectedMode && opt.prices[selectedMode]) {
      return {
        entry: opt.prices[selectedMode]!,
        prefix: "",
        modeHint: null,
      };
    }

    const entries = Object.entries(opt.prices) as [DeliveryMode, PriceEntry][];
    if (entries.length === 0) {
      return { entry: null, prefix: "", modeHint: null };
    }
    if (entries.length === 1) {
      return {
        entry: entries[0][1],
        prefix: "",
        modeHint: entries[0][0],
      };
    }
    const lowest = entries.reduce((best, curr) =>
      curr[1].price < best[1].price ? curr : best
    );
    return {
      entry: lowest[1],
      prefix: "From ",
      modeHint: null,
    };
  }

  function handleSelectOption(opt: ProgramOption) {
    setSelectedOptionId(opt.id);
    const availableModes = Object.keys(opt.prices) as DeliveryMode[];
    if (selectedMode && !availableModes.includes(selectedMode)) {
      setSelectedMode(availableModes[0] ?? null);
    } else if (!selectedMode && availableModes.length === 1) {
      setSelectedMode(availableModes[0]);
    }
  }

  function handleSelectMode(mode: DeliveryMode) {
    if (selectedOption && !selectedOption.prices[mode]) return;
    setSelectedMode(mode);
  }

  function handleApplyReferral(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = referralInput.trim().toUpperCase();
    if (!cleaned) {
      setReferralMsg("Enter a code.");
      return;
    }
    setAppliedReferral(cleaned);
    setReferralMsg(`Applied: ${cleaned}`);
  }

  const syllabusTitle = selectedOption
    ? `Syllabus — ${selectedOption.label}`
    : config.syllabusHeadingDefault;

  const syllabusItems = selectedOption
    ? selectedOption.syllabus
    : config.defaultSyllabus;

  function findPaperForSyllabusItem(item: string) {
    const codeMatch = item.match(/\(([A-Z]{2,3})\)/);
    if (codeMatch && PAPER_DETAILS[codeMatch[1]]) {
      return PAPER_DETAILS[codeMatch[1]];
    }
    const exactCode = item.split(/[—–-]/)[0].trim();
    if (PAPER_DETAILS[exactCode]) {
      return PAPER_DETAILS[exactCode];
    }
    if (item.toLowerCase().includes("accounting (paper 1)")) return PAPER_DETAILS.CA_ACC;
    if (item.toLowerCase().includes("business laws")) return PAPER_DETAILS.CA_LAW;
    if (item.toLowerCase().includes("quantitative")) return PAPER_DETAILS.CA_QA;
    if (item.toLowerCase().includes("economics")) return PAPER_DETAILS.CA_ECON;
    return null;
  }

  const modeGridClass =
    config.deliveryModes.length === 1
      ? "grid-cols-1 max-w-xs"
      : config.deliveryModes.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-3";

  return (
    <div className="space-y-6">
      {/* Warm Cream Card — matching screenshot with crisp motion */}
      <div className="rounded-2xl border border-[#efe3be] bg-[#fdf9ea] p-5 shadow-[0_6px_26px_rgba(180,83,9,0.08)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 text-xl font-bold text-[#9a3412] md:text-[22px]">
            <IndianRupee className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
            <span>Select Your Program Options</span>
          </h2>
          <button
            type="button"
            onClick={() => setInfoTarget({ type: "course", config })}
            className="inline-flex items-center gap-1 rounded-full border border-[#e7d4a5] bg-white px-3 py-1 text-xs font-semibold text-[#9a3412] transition-all duration-200 hover:border-orange-400 hover:bg-orange-50 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fee chart</span>
          </button>
        </div>

        {/* Course Level * */}
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            Course Level <span className="text-[#9a3412]">*</span>
          </p>

          <div className="mt-3 space-y-5">
            {config.optionGroups.map((group) => (
              <div key={group.id}>
                {config.optionGroups.length > 1 && (
                  <p className="mb-2 text-sm font-bold text-gray-900">
                    {group.title}{" "}
                    {group.subtitle && (
                      <span className="font-normal text-gray-500">
                        {group.subtitle}
                      </span>
                    )}
                  </p>
                )}

                <div
                  className={`grid gap-3 ${
                    config.isTiered
                      ? "grid-cols-1 sm:grid-cols-3"
                      : group.options.length === 1
                        ? "grid-cols-1 sm:max-w-md"
                        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                  }`}
                >
                  {group.options.map((opt, idx) => {
                    const isSelected = selectedOptionId === opt.id;
                    const { entry, prefix, modeHint } = getOptionDisplayPrice(opt);
                    const saved = getSavings(entry);

                    return (
                      <div
                        key={opt.id}
                        style={{ "--stagger": idx } as CSSProperties}
                        className="chip-enter relative"
                      >
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectOption(opt)}
                          className={`flex h-full min-h-[76px] w-full flex-col items-center justify-center rounded-xl border px-4 py-3 pr-9 text-center transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                            isSelected
                              ? "border-[#b45309] bg-[#fbe8d6] text-[#9a3412] shadow-sm ring-1 ring-[#b45309]/25"
                              : "border-[#e2e2dd] bg-white text-gray-900 hover:-translate-y-0.5 hover:border-[#d99b66] hover:shadow-sm"
                          }`}
                        >
                          <span
                            className={`text-sm leading-snug ${
                              isSelected ? "font-bold text-[#9a3412]" : "font-medium text-gray-900"
                            }`}
                          >
                            {opt.label}
                          </span>

                          {entry && (
                            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs">
                              {entry.originalPrice &&
                                entry.originalPrice > entry.price && (
                                  <span className="tabular-nums text-gray-400 line-through">
                                    {formatINR(entry.originalPrice)}
                                  </span>
                                )}
                              <AnimatedPrice
                                value={entry.price}
                                prefix={prefix}
                                durationMs={320}
                                className={`font-bold ${
                                  isSelected ? "text-[#9a3412]" : "text-gray-700"
                                }`}
                              />
                              {saved > 0 && (
                                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                                  -{formatINR(saved)}
                                </span>
                              )}
                            </div>
                          )}

                          {modeHint && !selectedMode && (
                            <span className="mt-0.5 text-[10px] text-gray-400">
                              {modeHint}
                            </span>
                          )}
                        </button>

                        {/* Sibling ? info button */}
                        <button
                          type="button"
                          onClick={() =>
                            setInfoTarget({
                              type: "option",
                              option: opt,
                              modes: config.deliveryModes,
                              courseName: config.name,
                            })
                          }
                          aria-label={`Details and syllabus for ${opt.fullTitle}`}
                          title={opt.fullTitle}
                          className={`absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold transition-all duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                            isSelected
                              ? "border-[#d99b66] bg-white text-[#9a3412] hover:bg-orange-50"
                              : "border-gray-200 bg-gray-50 text-gray-500 hover:border-orange-300 hover:bg-orange-50 hover:text-[#9a3412]"
                          }`}
                        >
                          ?
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Mode * */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
              Delivery Mode <span className="text-[#9a3412]">*</span>
            </p>
            {selectedOption &&
              Object.keys(selectedOption.prices).length === 1 && (
                <span className="text-xs font-medium text-[#9a3412]">
                  {Object.keys(selectedOption.prices)[0]} only
                </span>
              )}
          </div>

          <div className={`mt-2.5 grid gap-3 ${modeGridClass}`}>
            {config.deliveryModes.map((mode) => {
              const isSelected = selectedMode === mode;
              const isUnavailable = Boolean(
                selectedOption && !selectedOption.prices[mode]
              );
              const modePrice =
                selectedOption && selectedOption.prices[mode]
                  ? selectedOption.prices[mode]!
                  : null;

              return (
                <button
                  key={mode}
                  type="button"
                  disabled={isUnavailable}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectMode(mode)}
                  className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-4 py-2.5 text-center text-sm transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                    isUnavailable
                      ? "cursor-not-allowed border-dashed border-gray-200 bg-gray-50/70 text-gray-400"
                      : isSelected
                        ? "border-[#b45309] bg-[#fbe8d6] font-bold text-[#9a3412] shadow-sm ring-1 ring-[#b45309]/25"
                        : "border-[#e2e2dd] bg-white font-medium text-gray-900 hover:-translate-y-0.5 hover:border-[#d99b66] hover:shadow-sm"
                  }`}
                >
                  <span>{mode}</span>
                  {!isUnavailable && modePrice && (
                    <span className="mt-0.5 flex items-center gap-1 text-xs">
                      {modePrice.originalPrice &&
                        modePrice.originalPrice > modePrice.price && (
                          <span className="tabular-nums font-normal text-gray-400 line-through">
                            {formatINR(modePrice.originalPrice)}
                          </span>
                        )}
                      <AnimatedPrice
                        value={modePrice.price}
                        durationMs={280}
                        className={
                          isSelected
                            ? "font-bold text-[#9a3412]"
                            : "font-semibold text-gray-600"
                        }
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Package & Animated Total Summary */}
        {selectedOption && selectedMode && activePriceEntry && (
          <div
            key={`${selectedOption.id}-${selectedMode}`}
            className="panel-enter mt-6 flex flex-col justify-between gap-3 rounded-xl border-2 border-[#b45309] bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                Selected
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <p className="text-base font-bold text-gray-900">
                  {selectedOption.label} · {selectedMode}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setInfoTarget({
                      type: "option",
                      option: selectedOption,
                      modes: config.deliveryModes,
                      courseName: config.name,
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9a3412] underline decoration-orange-300 underline-offset-2 hover:text-orange-600"
                >
                  Syllabus
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-baseline gap-2 sm:justify-end">
              {activePriceEntry.originalPrice &&
                activePriceEntry.originalPrice > activePriceEntry.price && (
                  <span className="text-sm tabular-nums text-gray-400 line-through">
                    {formatINR(activePriceEntry.originalPrice)}
                  </span>
                )}
              <AnimatedPrice
                value={activePriceEntry.price}
                durationMs={420}
                className="text-3xl font-extrabold text-[#9a3412]"
              />
              {activeSavings > 0 && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                  Save {formatINR(activeSavings)}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Centered Action Row directly below cream card */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={!canApply}
            onClick={() => {
              setAgreedTerms(false);
              setApplyOpen(true);
            }}
            className={`min-w-[190px] rounded-xl px-7 py-3.5 text-base font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
              canApply
                ? "bg-gradient-to-r from-[#c2410c] to-[#9a3412] text-white shadow-lg hover:scale-[1.02] hover:brightness-105 active:scale-[0.98]"
                : "cursor-not-allowed bg-[#d7a48a] text-white/95 shadow-sm"
            }`}
          >
            Apply Now —{" "}
            <AnimatedPrice
              value={activePriceEntry?.price ?? 0}
              durationMs={420}
            />
          </button>

          <button
            type="button"
            aria-expanded={showReferral}
            onClick={() => setShowReferral((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-5 py-3.5 text-sm font-medium text-gray-800 shadow-xs transition-all duration-200 hover:border-orange-300 hover:bg-orange-50 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            <Tag className="h-4 w-4 text-orange-500" aria-hidden="true" />
            <span>{appliedReferral ?? "Have referral?"}</span>
          </button>
        </div>

        {/* Inline Referral Input */}
        {showReferral && (
          <form
            onSubmit={handleApplyReferral}
            className="panel-enter flex w-full max-w-sm flex-col gap-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm"
          >
            <div className="flex">
              <input
                aria-label="Referral code"
                name="referral_code"
                type="text"
                value={referralInput}
                onChange={(e) => {
                  setReferralInput(e.target.value);
                  setReferralMsg(null);
                }}
                placeholder="e.g. ADGA-ABC123"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="min-w-0 flex-1 rounded-l-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="rounded-r-lg bg-[#c2410c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#9a3412] active:scale-95"
              >
                Apply
              </button>
            </div>
            {referralMsg && (
              <p
                role="status"
                className={`text-xs font-medium ${
                  appliedReferral ? "text-emerald-700" : "text-red-600"
                }`}
              >
                {referralMsg}
              </p>
            )}
          </form>
        )}
      </div>

      {/* Dynamic Syllabus Section */}
      {showDynamicSyllabus && (
        <div
          key={syllabusTitle}
          className="panel-enter rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 md:text-xl">
              <GraduationCap className="h-5 w-5 text-orange-500" aria-hidden="true" />
              <span>{syllabusTitle}</span>
            </h2>
            {selectedOption && (
              <button
                type="button"
                onClick={() => setSelectedOptionId(null)}
                className="text-xs font-semibold text-orange-500 hover:underline"
              >
                Show all
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {syllabusItems.map((item, idx) => {
              const paper = findPaperForSyllabusItem(item);
              return (
                <div
                  key={item}
                  style={{ "--stagger": idx } as CSSProperties}
                  className="chip-enter flex items-center justify-between gap-2 rounded-xl border border-orange-100 bg-orange-50/40 px-3.5 py-2.5 text-sm font-medium text-gray-800 transition-colors hover:border-orange-200 hover:bg-orange-50/70"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                    <span>{item}</span>
                  </div>
                  {paper && (
                    <button
                      type="button"
                      onClick={() => setInfoTarget({ type: "paper", paper })}
                      aria-label={`Details for ${paper.fullName}`}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-white text-xs font-bold text-[#9a3412] transition hover:scale-110 hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                    >
                      ?
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Question-Mark Full Details Dialog */}
      <ProgramInfoDialog
        target={infoTarget}
        onClose={() => setInfoTarget(null)}
        onSelectOption={(id) => {
          const found = allOptions.find((o) => o.id === id);
          if (found) handleSelectOption(found);
        }}
      />

      {/* Apply Modal */}
      <AccessibleDialog
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        title={`Apply — ${config.shortName}`}
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-4">
          {selectedOption && selectedMode && activePriceEntry && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#efe3be] bg-[#fdf9ea] px-4 py-3">
              <div>
                <p className="text-sm font-bold text-gray-900">
                  {selectedOption.label} · {selectedMode}
                </p>
                {appliedReferral && (
                  <p className="text-xs font-semibold text-emerald-700">
                    Referral: {appliedReferral}
                  </p>
                )}
              </div>
              <span className="text-lg font-extrabold tabular-nums text-[#9a3412]">
                {formatINR(activePriceEntry.price)}
              </span>
            </div>
          )}

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs leading-relaxed text-gray-600">
            Fees once paid are non-refundable. Submitting registers your seat
            request; our team confirms schedule and payment details.
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-gray-800">
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#c2410c]"
            />
            <span>I agree to the Terms &amp; Conditions</span>
          </label>

          {agreedTerms && (
            <div className="panel-enter border-t border-gray-200 pt-4">
              <BookDemoForm
                defaultCourse={config.name}
                defaultMessage={
                  selectedOption && selectedMode && activePriceEntry
                    ? `Selected: ${selectedOption.fullTitle} | Mode: ${selectedMode} | Fee: ${formatINR(activePriceEntry.price)}${
                        appliedReferral ? ` | Referral: ${appliedReferral}` : ""
                      }`
                    : ""
                }
                metadata={{
                  programSlug: config.slug,
                  optionId: selectedOption?.id ?? null,
                  optionLabel: selectedOption?.label ?? null,
                  deliveryMode: selectedMode ?? null,
                  priceINR: activePriceEntry?.price ?? null,
                  originalPriceINR: activePriceEntry?.originalPrice ?? null,
                  referralCode: appliedReferral ?? null,
                }}
                formType="Course Enquiry"
                source={`program_selector_${config.slug}`}
                submitLabel={`Confirm (${
                  activePriceEntry ? formatINR(activePriceEntry.price) : "Enquire"
                })`}
              />
            </div>
          )}
        </div>
      </AccessibleDialog>
    </div>
  );
}
