"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    src: "/assets/banner-1.webp",
    alt: "Build a global career in finance with ACCA at Amit Dharaniya Global Academy",
    href: "/courses",
  },
  {
    src: "/assets/banner-2.webp",
    alt: "Learn from Amit Dharaniya — India's first IFRS corporate trainer",
    href: "/consultation",
  },
  {
    src: "/assets/banner-3.webp",
    alt: "100% Placement Support for ADGA ACCA Graduates",
    href: "/contact",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section
      aria-label="Featured banners"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-white"
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <Link
            key={slide.src}
            href={slide.href}
            className="relative block w-full shrink-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              width={1600}
              height={500}
              sizes="100vw"
              priority={i === 0}
              className="h-auto w-full object-contain"
            />
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous banner"
        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-black/60 md:h-11 md:w-11"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next banner"
        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-black/60 md:h-11 md:w-11"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to banner ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-6 bg-white shadow"
                : "w-2.5 bg-white/55 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
