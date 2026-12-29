"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NewsflashItem } from "@/types/database";

// Constant scroll speed in pixels/second — identical across mobile, tablet & desktop
const SCROLL_SPEED_PX_PER_SEC = 115;

export function NewsflashTicker({
  items,
  darkPreview = false,
}: {
  items: NewsflashItem[];
  darkPreview?: boolean;
}) {
  const halfTrackRef = useRef<HTMLDivElement>(null);
  const [durationSec, setDurationSec] = useState<number>(14);
  const [shiftPx, setShiftPx] = useState<number | null>(null);

  useEffect(() => {
    const el = halfTrackRef.current;
    if (!el) return;

    const measure = () => {
      const width = el.scrollWidth;
      if (width > 0) {
        setShiftPx(width);
        setDurationSec(Math.max(4, width / SCROLL_SPEED_PX_PER_SEC));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items]);

  if (!items || items.length === 0) return null;

  const renderGroup = (keyPrefix: string, isRef: boolean) => (
    <div
      ref={isRef ? halfTrackRef : undefined}
      aria-hidden={!isRef ? true : undefined}
      className="flex shrink-0 items-center gap-4 pr-4"
    >
      {items.map((item) => {
        const cardClass = darkPreview
          ? "inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_3px_10px_rgba(0,0,0,0.35)] transition hover:border-red-500 sm:text-base"
          : "inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border border-gray-200/80 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-[0_3px_12px_rgba(15,23,42,0.09)] transition hover:border-red-300 hover:text-red-600 sm:text-base";

        return item.link_url ? (
          <Link
            key={`${keyPrefix}-${item.id}`}
            href={item.link_url}
            className={cardClass}
          >
            {item.message}
          </Link>
        ) : (
          <span key={`${keyPrefix}-${item.id}`} className={cardClass}>
            {item.message}
          </span>
        );
      })}
    </div>
  );

  return (
    <section
      aria-label="Latest announcements"
      className={
        darkPreview
          ? "relative overflow-hidden rounded-xl border border-slate-700 bg-slate-950 text-white"
          : "relative isolate overflow-hidden border-y border-gray-200 bg-[#f8fafc] shadow-[0_2px_10px_rgba(15,23,42,0.05)]"
      }
    >
      <div className="flex min-h-16 items-stretch sm:min-h-[70px]">
        {/* Clean classic red label — no icon, no dot */}
        <div className="relative z-20 flex shrink-0 items-center justify-center bg-red-600 px-5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[4px_0_14px_rgba(0,0,0,0.12)] sm:px-7 sm:text-sm">
          <span className="sm:hidden">News</span>
          <span className="hidden sm:inline">Newsflash</span>
        </div>

        {/* Minimal white-card marquee at constant px/s speed */}
        <div className="newsflash-viewport relative flex min-w-0 flex-1 items-center overflow-hidden py-3">
          <div
            className="newsflash-track"
            style={
              {
                "--newsflash-duration": `${durationSec}s`,
                ...(shiftPx
                  ? { "--newsflash-shift": `-${shiftPx}px` }
                  : {}),
              } as React.CSSProperties
            }
          >
            {renderGroup("a", true)}
            {renderGroup("b", false)}
            {renderGroup("c", false)}
          </div>
        </div>
      </div>
    </section>
  );
}
