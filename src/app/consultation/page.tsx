import { CheckCircle2 } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { BookDemoForm } from "@/components/forms/BookDemoForm";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Book a Free Demo Class | Consultation | ADGA",
  description:
    "Book a free ACCA, CA, or CMA demo class and personalized career consultation with Amit Dharaniya Global Academy.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return (
    <PublicShell>
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 md:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
              Free Consultation
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-5xl">
              Book a <span className="text-orange-500">Free Demo Class</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-700">
              Fill in your details and we&apos;ll get back to you shortly with
              upcoming demo session timings, exemption evaluation, and a
              personalized study roadmap.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-700">
              {[
                "1:1 career roadmap & exemption eligibility check",
                "Experience live teaching style from ADGA faculty",
                "Compare Online, Hybrid, Dehradun & Chandigarh batches",
                "Guidance on placement pathways & scholarships",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-orange-100">
            <h2 className="mb-1 text-xl font-bold text-gray-900">
              Reserve Your Seat
            </h2>
            <p className="mb-5 text-xs text-gray-500">
              No payment required. Free academic consultation.
            </p>
            <BookDemoForm
              source="book_demo_form"
              formType="Book Demo"
              submitLabel="Book Free Demo"
            />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
