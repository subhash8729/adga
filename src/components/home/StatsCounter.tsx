"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 500, suffix: "+", label: "No. of Students\nSatisfied" },
  { value: 100, suffix: "+", label: "Certifications\nProcessed" },
  { value: 300, suffix: "+", label: "Total Students\nRecruited" },
];

export function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1100;
    const startTime = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.value * eased)));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  return (
    <div ref={ref} className="mx-auto max-w-4xl px-4">
      <div className="grid grid-cols-3 divide-x divide-orange-100 rounded-2xl border border-orange-200/80 bg-white px-2 py-5 shadow-[0_8px_28px_rgba(194,65,12,0.08)] sm:px-6 sm:py-6">
        {STATS.map(({ suffix, label }, i) => (
          <div key={label} className="flex flex-col items-center px-2 text-center">
            <div className="text-xl font-extrabold tracking-tight text-orange-500 sm:text-3xl md:text-4xl">
              {counts[i]}
              {suffix}
            </div>
            <p className="mt-1 whitespace-pre-line text-[10px] font-semibold leading-tight text-gray-800 sm:text-xs md:text-sm">
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
