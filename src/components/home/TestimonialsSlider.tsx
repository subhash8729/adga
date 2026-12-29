"use client";

import { useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/defaults";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";

export function TestimonialsSlider() {
  const {
    index: mobileIndex,
    setIndex: setMobileIndex,
    pauseHandlers,
  } = useMobileAutoScroll(TESTIMONIALS.length, {
    intervalMs: 2500,
    maxWidthPx: 767,
  });
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);
  const visible = TESTIMONIALS.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="w-full bg-white px-4 py-14 md:px-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-yellow-500 md:text-4xl">
            Testimonials
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#f9d632] to-[#c2410c]" />
        </div>

        {/* Mobile auto-scrolling single-card slider with dots */}
        <div className="mx-auto max-w-xs md:hidden" {...pauseHandlers}>
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="w-full shrink-0 p-1">
                  <TestimonialCard t={t} />
                </div>
              ))}
            </div>
          </div>

          {TESTIMONIALS.length > 1 && (
            <div className="mt-5 flex items-center justify-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setMobileIndex(i)}
                  aria-label={`Testimonial from ${t.name}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === mobileIndex
                      ? "w-5 bg-orange-500"
                      : "w-2.5 bg-orange-200"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Desktop 3-card grid */}
        <div className="hidden md:block">
          <div className="grid grid-cols-3 gap-6">
            {visible.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous testimonials"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`Testimonials page ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === page ? "w-6 bg-orange-500" : "w-2.5 bg-orange-200"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next testimonials"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  t,
}: {
  t: { name: string; location: string; quote: string };
}) {
  return (
    <article className="flex min-h-[290px] flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-[0_8px_28px_rgba(15,23,42,0.07)]">
      <div>
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-sm font-extrabold tracking-wide text-orange-500">
          {t.name}
        </div>
        <p className="mb-4 text-sm italic leading-relaxed text-gray-700">
          “{t.quote}”
        </p>
      </div>
      <div>
        <p className="flex items-center justify-center gap-1.5 text-sm font-bold text-gray-900">
          {t.name}
          <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-600">
            <BadgeCheck className="h-4 w-4" />
            Verified
          </span>
        </p>
        <p className="mt-0.5 text-xs text-gray-500">{t.location}</p>
      </div>
    </article>
  );
}
