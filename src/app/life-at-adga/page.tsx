import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, MonitorPlay, Sparkles, Users } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Life at ADGA | Amit Dharaniya Global Academy",
  description:
    "Discover the vibrant life at Amit Dharaniya Global Academy. Explore our campuses in Dehradun and Chandigarh, culture, and hybrid learning model designed for your success.",
  path: "/life-at-adga",
  ogImage: "/assets/campus-dehradun.avif",
});

export default function LifeAtAdgaPage() {
  return (
    <PublicShell>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-yellow-50 px-4 py-14 text-center md:px-10 md:py-20">
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
            <Sparkles className="h-3.5 w-3.5" />
            Beyond the Classroom, Into a Community
          </span>
          <h1 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Grow with <span className="text-orange-500">confidence</span>,
            purpose & pride
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-700 md:text-lg">
            At Amit Dharaniya Global Academy, students don’t just attend
            classes—they become part of a driven, supportive community. Whether
            on campus or online, every experience is designed to help you
            thrive.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-orange-600"
            >
              Start Your Journey
            </Link>
            <a
              href="#campuses"
              className="rounded-lg border border-orange-300 bg-white px-6 py-3 text-sm font-semibold text-orange-500 hover:bg-orange-50"
            >
              Explore Campuses
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { title: "2 Campuses", desc: "Dehradun & Chandigarh" },
              { title: "Interactive Classes", desc: "Digital boards & LMS access" },
              { title: "Mentor Access", desc: "Close guidance & support" },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-orange-100"
              >
                <p className="text-lg font-bold text-orange-500">{s.title}</p>
                <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campuses */}
      <section id="campuses" className="mx-auto max-w-6xl px-4 py-16 md:px-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 md:text-4xl">
            Our Campuses: <span className="text-orange-500">Designed for Success</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Choose an environment that matches your energy—serene focus or
            dynamic city vibe. Either way, you get the same world-class learning
            experience.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Dehradun */}
          <article className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100">
            <div className="relative h-64 w-full overflow-hidden bg-gray-100">
              <Image
                src="/assets/campus-dehradun.avif"
                alt="ADGA Campus at Dehradun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-7">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-orange-500">
                <MapPin className="h-4 w-4" />
                Mussoorie Road, Malsi, Dehradun
              </p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                Campus @ Dehradun
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Nestled in the scenic surroundings of Malsi, our Dehradun campus
                offers a peaceful and focused space to learn. Fully equipped
                with digital whiteboards, high-speed connectivity, and a robust
                LMS, every class is interactive and available later for
                revision.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {[
                  "High-speed connectivity",
                  "Digital whiteboards",
                  "LMS revision access",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-orange-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs italic text-gray-500">
                Ideal for students who thrive in serene, immersive academic
                environments.
              </p>
              <Link
                href="/consultation"
                className="mt-5 inline-block rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Apply Now
              </Link>
            </div>
          </article>

          {/* Chandigarh */}
          <article className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100">
            <div className="relative h-64 w-full overflow-hidden bg-gray-100">
              <Image
                src="/assets/campus-chandigarh.avif"
                alt="ADGA Campus at Chandigarh"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-7">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-orange-500">
                <MapPin className="h-4 w-4" />
                Ambala Chandigarh Highway, Maya Garden Magnesia Mall
              </p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                Campus @ Chandigarh
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Located at Maya Garden Magnesia Mall, the Chandigarh campus
                combines convenience and innovation. Modern classrooms, online
                learning integration, and a high-energy student vibe make it a
                hub for dynamic learners.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {[
                  "Modern, dynamic vibe",
                  "Seamless online integration",
                  "Interactive classrooms",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-orange-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs italic text-gray-500">
                Perfect for those who seek a balance of structure and urban
                energy.
              </p>
              <Link
                href="/consultation"
                className="mt-5 inline-block rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Apply Now
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Culture & Hybrid Learning */}
      <section className="bg-gray-50 px-4 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-100">
              <h2 className="text-2xl font-bold text-orange-500">
                A Culture That Builds Confidence
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                From group mentoring to festival celebrations, ADGA offers more
                than academics. Students find friends, mentors, and moments of
                growth that stay for life—professional yet personal, structured
                but never cold.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Supportive peer groups",
                  "Festival & community events",
                  "Group mentoring",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-orange-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-orange-50/50 p-4">
                  <p className="text-xs font-bold uppercase text-orange-500">
                    Student Spotlight
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    Confidence through mentorship
                  </p>
                  <p className="mt-1 text-xs text-gray-600">
                    Personalized guidance to help you aim higher every term.
                  </p>
                </div>
                <div className="rounded-2xl bg-yellow-50 p-4">
                  <p className="text-xs font-bold uppercase text-yellow-700">
                    Community Wins
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    Learning beyond lectures
                  </p>
                  <p className="mt-1 text-xs text-gray-600">
                    Clubs, events, and showcases that build your portfolio.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-100">
              <p className="text-xs font-bold uppercase tracking-wide text-orange-500">
                Stay Connected, Stay Ahead
              </p>
              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                Hybrid learning that fits your life
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                Learn on campus or online with a model that respects your time
                and goals.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {[
                  { Icon: MonitorPlay, title: "Anytime Access", desc: "LMS & recordings" },
                  { Icon: MapPin, title: "On-Campus", desc: "Interactive classrooms" },
                  { Icon: Users, title: "Community", desc: "Peer groups & clubs" },
                  { Icon: Sparkles, title: "Mentorship", desc: "1:1 guidance" },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="rounded-xl border border-gray-200 p-4">
                    <Icon className="mb-2 h-5 w-5 text-orange-500" />
                    <p className="text-sm font-bold text-gray-900">{title}</p>
                    <p className="text-xs text-gray-600">{desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/courses"
                  className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  Apply for Hybrid
                </Link>
                <Link
                  href="/contact"
                  className="rounded-lg border border-orange-300 px-5 py-2.5 text-sm font-semibold text-orange-500 hover:bg-orange-50"
                >
                  Talk to a Mentor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#c2410c] px-4 py-12 text-center text-white">
        <h2 className="text-2xl font-bold text-yellow-300 md:text-3xl">
          Ready to lift your future at ADGA?
        </h2>
        <p className="mt-2 text-sm text-white/95 md:text-base">
          Admissions are open. Scholarships available for early applicants.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/consultation"
            className="rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-orange-500 shadow hover:bg-orange-50"
          >
            Apply Now
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-white px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Contact Admissions
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
