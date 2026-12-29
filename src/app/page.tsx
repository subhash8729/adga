import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { NewsflashTicker } from "@/components/home/NewsflashTicker";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { StatsCounter } from "@/components/home/StatsCounter";
import { CourseShowcase } from "@/components/home/CourseShowcase";
import { LatestBlogs } from "@/components/home/LatestBlogs";
import { LiveSessions } from "@/components/home/LiveSessions";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import {
  getActiveNewsflash,
  getPublishedArticles,
  getPublishedCourses,
} from "@/services/public-data";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Best ACCA Coaching in India | Amit Dharaniya Global Academy",
  description:
    "ACCA Coaching in India by Amit Dharaniya, one of India's first IFRS Corporate Trainers. Get guaranteed placement (4.5L - 6L PA) with our expert-led, 100% successful programs (Online/Hybrid/Classroom).",
  path: "/",
});

const WHY_CHOOSE_US = [
  {
    num: "1",
    title: "India's first IFRS corporate trainer",
    desc: "Trained & certified ACCA professional. Delivered more than 10,000 hours of training.",
  },
  {
    num: "2",
    title: "100% Placement for ADGA",
    desc: "ACCA Graduates — Our alumni network spans leading firms across India and abroad.",
  },
  {
    num: "3",
    title: "Packages from 4.5L - 6L PA in India",
    desc: "For students after completing 9 out of 13 papers with ADGA.",
  },
  {
    num: "4",
    title: "Flexible course delivery (In-class, Hybrid & Online)",
    desc: "Face-to-face & virtual learning at Dehradun & Chandigarh campus with state of the art infrastructure.",
  },
];

export default async function HomePage() {
  const [newsflash, courses, { articles }] = await Promise.all([
    getActiveNewsflash(),
    getPublishedCourses(),
    getPublishedArticles({ pageSize: 3 }),
  ]);

  return (
    <PublicShell>
      {/* Fast, High-Contrast Newsflash Ticker */}
      <NewsflashTicker items={newsflash} />

      {/* Main Hero Banner Carousel */}
      <HeroCarousel />

      {/* Classic Modern Why Choose Us Section */}
      <section className="bg-gradient-to-b from-white to-slate-50/70 px-4 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-9 text-center md:mb-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-orange-500 md:text-4xl">
              Why Choose Us
            </h2>
            <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-[#c2410c] to-[#f9d632]" />
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Numbered highlights */}
            <div className="space-y-4 lg:col-span-6">
              {WHY_CHOOSE_US.map((item) => (
                <article
                  key={item.num}
                  className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition hover:border-orange-200 hover:shadow-[0_10px_24px_rgba(194,65,12,0.08)] sm:p-5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-extrabold text-white shadow-sm sm:h-9 sm:w-9">
                    {item.num}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold leading-snug text-orange-500 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Framed corporate video showcase */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-black shadow-[0_14px_38px_rgba(15,23,42,0.08)]">
                <video
                  src="https://res.cloudinary.com/db9e7hiih/video/upload/ADGA_Website_Video_pvevt8.mp4"
                  poster="/assets/corporate-video.png"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Amit Dharaniya Global Academy Corporate & ACCA Training Video"
                  className="aspect-video h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Showcase (Mobile swipeable carousel / Desktop static grid) */}
      <CourseShowcase courses={courses} />

      {/* Clean Horizontal 3-Column Stats Bar */}
      <section className="bg-white pb-12 pt-1 md:pb-16">
        <StatsCounter />
      </section>

      {/* A Qualification That Opens Global Doors (Burnt Orange Arched Section) */}
      <section className="relative overflow-hidden bg-[#c2410c] pt-12 text-center md:pt-16">
        <div className="relative z-10 mx-auto max-w-3xl px-5 pb-10">
          <h2 className="mb-4 text-2xl font-extrabold leading-tight text-yellow-300 md:text-4xl">
            A Qualification That <br /> Opens Global Doors
          </h2>
          <p className="mx-auto mb-7 max-w-2xl text-sm leading-relaxed text-white/95 md:text-base">
            The ACCA (Association of Chartered Certified Accountants) is one of
            the most recognised and respected accountancy qualifications in the
            world. With its presence in over 180 countries and acceptance by
            thousands of multinational employers, it prepares you not just to
            work but to lead in international finance.
          </p>
          <Link
            href="/accaworld"
            className="inline-block rounded-md bg-white px-7 py-2.5 text-sm font-bold text-orange-500 shadow-md transition hover:bg-orange-50"
          >
            Explore the ACCA Journey
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-4xl items-end justify-center overflow-hidden rounded-t-full bg-white px-4 pt-8 md:pt-10">
          <Image
            src="/assets/ADGA-GLOBE-VECTOR.png"
            alt="ACCA Global Qualification Illustration"
            width={721}
            height={360}
            className="h-auto w-[92%] max-w-[640px] object-contain"
          />
        </div>
      </section>

      {/* Student Testimonials */}
      <TestimonialsSlider />

      {/* Meet Amit Dharaniya Section with Signature Amber Arch */}
      <section className="w-full overflow-hidden bg-white pt-12 text-center md:pt-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-2xl font-extrabold leading-tight text-yellow-500 md:text-4xl">
            Learn From a Mentor Who <br /> Has Walked the Path
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-700 md:text-base">
            Amit Dharaniya is not just a finance educator. He is one of India’s
            first IFRS corporate trainers, a mentor with more than 35 years of
            experience, and a trusted name in the ACCA community. His career
            spans roles in KPMG, TMF Group, Axis Risk Consulting, and BDO India,
            where he trained professionals in real-world finance, audit, and
            reporting. As the founder of ADGA, his vision is clear: to give
            Indian students the kind of coaching, clarity, and confidence that
            global careers demand.
          </p>
          <Link
            href="/amitdharaniya"
            className="mt-6 inline-block rounded-md bg-orange-500 px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            Meet Your Mentor
          </Link>
        </div>

        {/* Warm amber/orange semicircular arch framing mentor portrait (matching PDF) */}
        <div className="relative mx-auto mt-10 flex w-full max-w-4xl items-end justify-center overflow-hidden rounded-t-full bg-gradient-to-b from-[#fbbf24] via-[#f59e0b] to-[#ea580c] px-4 pt-8 shadow-inner md:mt-12 md:pt-12">
          <div className="overflow-hidden rounded-t-full px-3 pt-3">
            <Image
              src="/assets/amit-sir-good.png"
              alt="Amit Dharaniya — Founder & Lead Mentor"
              width={460}
              height={460}
              className="mx-auto h-auto w-60 object-cover sm:w-72 md:w-80"
            />
          </div>
        </div>
      </section>

      {/* Experience the ADGA Environment (Brand Yellow Arched Section) */}
      <section className="relative overflow-hidden bg-[#f9d632] pt-12 text-center md:pt-16">
        <div className="relative z-10 mx-auto max-w-3xl px-5 pb-10">
          <h2 className="mb-4 text-2xl font-extrabold leading-tight text-gray-900 md:text-4xl">
            A Qualification That <br /> Opens Global Doors
          </h2>
          <p className="mx-auto mb-7 max-w-2xl text-sm leading-relaxed text-gray-900/90 md:text-base">
            The ACCA (Association of Chartered Certified Accountants) is one of
            the most recognised and respected accountancy qualifications in the
            world. With its presence in over 180 countries and acceptance by
            thousands of multinational employers, it prepares you not just to
            work but to lead in international finance.
          </p>
          <Link
            href="/life-at-adga"
            className="inline-block rounded-md bg-white px-7 py-2.5 text-sm font-bold text-orange-500 shadow-md transition hover:bg-orange-50"
          >
            Experience the ADGA Environment
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-4xl items-end justify-center overflow-hidden rounded-t-full bg-white px-4 pt-8 md:pt-10">
          <Image
            src="/assets/acca-ellipse.png"
            alt="ADGA Campus Learning Environment"
            width={721}
            height={360}
            className="h-auto w-[92%] max-w-[640px] object-contain"
          />
        </div>
      </section>

      {/* Latest Blogs Section (from PDF) */}
      <LatestBlogs articles={articles} />

      {/* Live Sessions */}
      <LiveSessions />
    </PublicShell>
  );
}
