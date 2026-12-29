import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, Globe2, Linkedin, Quote } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { buildPageMetadata, personJsonLd } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Meet Amit Dharaniya: India's Top ACCA Mentor & IFRS Corporate Trainer",
  description:
    "Learn from Amit Dharaniya, 35+ years experience at KPMG, BDO India. One of India's first IFRS Corporate Trainers shaping global ACCA professionals.",
  path: "/amitdharaniya",
  ogImage: "/assets/amit-dharaniya-1.jpg",
});

export default function AmitDharaniyaPage() {
  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
              ADGA
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Meet <span className="text-orange-500">Amit Dharaniya</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">
              Where Indian Classrooms meet Global Ambition. Rooted in India,
              Designed for the World.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-orange-600"
              >
                Explore Our Courses
              </Link>
              <a
                href="https://www.linkedin.com/in/amit-dharaniya/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-orange-300 bg-white px-5 py-3 text-sm font-semibold text-orange-500 transition hover:bg-orange-50"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-orange-100">
            <Image
              src="/assets/amit-dharaniya-1.jpg"
              alt="Amit Dharaniya — Founder & Lead ACCA Mentor"
              width={900}
              height={700}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Discover the Journey */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/assets/amit-dharaniya-2.jpg"
              alt="Amit Dharaniya teaching and mentoring students"
              width={800}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-orange-500">
              Discover the journey
            </h2>
            <p className="mt-4 leading-relaxed text-gray-700">
              Amit Dharaniya isn’t just a name on the faculty list; he’s the
              reason ADGA exists. With leadership experience spanning KPMG, TMF
              Group, Axis Risk Consulting, and BDO India, and recognition as one
              of India’s Top 10 Education Leaders (2020), Amit brings unmatched
              passion, depth, and purpose to professional education.
            </p>
            <p className="mt-4 leading-relaxed text-gray-700">
              Whether it&apos;s leading ACCA batches at Unacademy, training
              corporates in IFRS long before it became mainstream, or guiding
              students across India toward international careers, Amit’s work
              has always focused on one thing:{" "}
              <strong className="text-orange-500">transformation</strong>.
            </p>

            <h3 className="mt-8 text-xl font-bold text-gray-900">
              From Educator to Trailblazer
            </h3>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <span>
                  In 2009, Amit Dharaniya became one of the first IFRS corporate
                  trainers in India—training thousands to think critically, lead
                  ethically, and succeed globally.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <span>
                  His belief: international qualifications like ACCA must be
                  accessible—irrespective of geography, affordability, or
                  access—with mentorship that’s future-ready, personal, and
                  practical.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-orange-50/60 px-4 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-orange-100">
            <h2 className="text-2xl font-bold text-orange-500">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-gray-700">
              To support the dreams of people aspiring to become entrepreneurs
              with global footprints and to help them join an elite group of
              skilled individuals holding a global passport.
            </p>
            <p className="mt-3 leading-relaxed text-gray-700">
              We aim to enjoy the process of transformation—seeing ordinary
              students evolve into extraordinary professionals, witnessing pride
              in mentors, confidence in achievers, and joy in families as dreams
              become milestones.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-orange-100">
            <h2 className="text-2xl font-bold text-orange-500">Our Vision</h2>
            <p className="mt-4 leading-relaxed text-gray-700">
              Amit Dharaniya Global Academy exists to share knowledge and lived
              experience with the next generation—so every student can not just
              learn, but know, excel, and rise.
            </p>
            <p className="mt-3 leading-relaxed text-gray-700">
              We believe global business qualifications should be accessible in
              India to build an industry-ready, globally relevant workforce with
              strong ethics, professional competence, and unshakable integrity.
            </p>
          </div>
        </div>
      </section>

      {/* Founder, Mentor, Believer */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Founder, Mentor, <span className="text-orange-500">Believer</span>
            </h2>
            <p className="mt-4 flex items-start gap-3 leading-relaxed text-gray-700">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
              <span>
                Amit Dharaniya continues to teach, mentor, and personally engage
                with every cohort at ADGA—building careers, rewriting
                confidence, and unlocking true potential.
              </span>
            </p>
            <blockquote className="mt-6 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-6">
              <Quote className="mb-2 h-6 w-6 text-orange-500" />
              <p className="text-lg font-semibold italic text-gray-900">
                “The goal isn’t to live forever. The goal is to create something
                that will.”
              </p>
            </blockquote>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/assets/amit-dharaniya-3.jpg"
              alt="Amit Dharaniya mentoring future global finance leaders"
              width={800}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <TestimonialsSlider />

      {/* Bottom CTA */}
      <section className="bg-[#c2410c] px-4 py-14 text-center text-white">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-yellow-300">
            Learn from the Visionary
          </h2>
          <p className="mt-3 text-white/95">
            Whether beginning an ACCA journey or switching to international
            finance, this mentorship brings more than a curriculum—clarity,
            structure, and belief.
          </p>
          <Link
            href="/courses"
            className="mt-6 inline-block rounded-lg bg-white px-7 py-3 text-sm font-semibold text-orange-500 shadow transition hover:bg-orange-50"
          >
            Explore Our Courses
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
