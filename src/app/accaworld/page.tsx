import Image from "next/image";
import Link from "next/link";
import { Briefcase, CheckCircle2, Globe2, ShieldCheck, Users } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "ACCA Course Scope in India: Global Career, Eligibility & Salary (₹6–20L PA)",
  description:
    "Discover the ACCA Course Scope in India! Learn about global recognition (180+ countries), high salary packages (₹6–20 Lakhs PA), eligibility, and career paths in IFRS.",
  path: "/accaworld",
  ogImage: "/assets/world-of-acca.png",
});

export default function AccaWorldPage() {
  return (
    <PublicShell>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
              World of ACCA
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Discover the <span className="text-orange-500">Global Power</span>{" "}
              of ACCA
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-700 md:text-lg">
              In today&apos;s fast-evolving business landscape, having a globally
              recognised accounting qualification is no longer optional;
              it&apos;s essential. ACCA is one of the most respected finance
              qualifications worldwide. At ADGA, we don’t just teach ACCA — we
              help you live it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-orange-600"
              >
                Apply Now
              </Link>
              <Link
                href="/consultation"
                className="rounded-lg border border-orange-300 bg-white px-6 py-3 text-sm font-semibold text-orange-500 transition hover:bg-orange-50"
              >
                Book Free Demo
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl bg-white p-4 shadow-xl ring-1 ring-orange-100">
            <Image
              src="/assets/world-of-acca.png"
              alt="World of ACCA Global Career Recognition"
              width={900}
              height={600}
              priority
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* What is ACCA */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:px-10">
        <div className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-100 md:p-10">
          <h2 className="text-2xl font-bold text-orange-500 md:text-3xl">
            What is ACCA?
          </h2>
          <p className="mt-4 leading-relaxed text-gray-700">
            ACCA (Association of Chartered Certified Accountants) is a globally
            recognised professional accounting qualification. With over{" "}
            <strong>240,000 members</strong> and{" "}
            <strong>500,000 students</strong> across{" "}
            <strong>180+ countries</strong>, it opens doors to a wide range of
            opportunities in finance, accounting, consulting, and leadership
            roles.
          </p>
          <p className="mt-3 leading-relaxed text-gray-700">
            The ACCA course structure blends technical expertise, ethical
            practice, and professional skills — making you job-ready from day
            one.
          </p>
        </div>

        {/* Why ACCA Matters */}
        <h2 className="mt-14 text-center text-2xl font-bold text-gray-900 md:text-3xl">
          Why ACCA Matters for Your Career
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: Globe2,
              title: "Global Recognition",
              desc: "Employers worldwide actively seek ACCA-qualified professionals.",
            },
            {
              Icon: Briefcase,
              title: "Versatile Career Options",
              desc: "From auditing and taxation to business analysis and investment banking.",
            },
            {
              Icon: Users,
              title: "Work While You Study",
              desc: "Flexibility to gain work experience alongside studies.",
            },
            {
              Icon: ShieldCheck,
              title: "Ethics & Professionalism",
              desc: "Curriculum includes a strong focus on global ethics.",
            },
          ].map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-orange-100 bg-orange-50/40 p-6"
            >
              <Icon className="mb-3 h-8 w-8 text-orange-500" />
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm text-gray-700">{desc}</p>
            </div>
          ))}
        </div>

        {/* Videos */}
        <h2 className="mt-16 text-center text-2xl font-bold text-orange-500 md:text-3xl">
          Explore ACCA Insights
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/qUc1u0EsHvw"
              title="ACCA Course Scope & Career Guidance"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/jTEFot_V5x4"
              title="Why Choose ACCA at ADGA"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </div>

        {/* Why ADGA + Who Can Join */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-gray-50 p-8 ring-1 ring-gray-200">
            <h2 className="text-2xl font-bold text-orange-500">
              Why Choose ADGA for Your ACCA Journey?
            </h2>
            <ul className="mt-5 space-y-3 text-gray-700">
              {[
                "Paper-wise scheduling to keep focus clear",
                "Mentoring from India’s first IFRS corporate trainer, Amit Dharaniya",
                "Flexible learning: Classroom, LIVE online & recorded options",
                "100% placement track record for qualifying students",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#f9d632]/25 p-8 ring-1 ring-yellow-300">
            <h2 className="text-2xl font-bold text-gray-900">
              Who Can Join ACCA?
            </h2>
            <p className="mt-4 leading-relaxed text-gray-800">
              If you’ve completed 10th or junior college, you can begin your
              ACCA journey through our tailored programs. Whether you’re from
              commerce, science, or arts, ACCA welcomes learners from all
              streams.
            </p>
            <h3 className="mt-6 text-xl font-bold text-orange-500">
              Join the World, Not Just a Course
            </h3>
            <p className="mt-2 leading-relaxed text-gray-800">
              ACCA trains you to think like a global finance leader. With a
              curriculum that evolves with industry needs, real-world
              applications, and strong ethical grounding, ACCA professionals are
              shaping the future of business.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#c2410c] px-4 py-12 text-center text-white">
        <h2 className="text-2xl font-bold text-yellow-300 md:text-3xl">
          Ready to Begin Your ACCA Journey?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/95 md:text-base">
          Explore our structured morning, evening, hybrid, and weekend programs.
        </p>
        <Link
          href="/courses"
          className="mt-6 inline-block rounded-lg bg-white px-7 py-3 text-sm font-semibold text-orange-500 shadow hover:bg-orange-50"
        >
          Apply Now
        </Link>
      </section>
    </PublicShell>
  );
}
