import { PublicShell } from "@/components/layout/PublicShell";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Terms of Use | ADGA",
  description: "Terms of use governing access to Amit Dharaniya Global Academy website and services.",
  path: "/guidelines/terms",
});

export default function TermsPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-4xl px-4 py-14 md:px-8 prose-article">
        <h1 className="text-3xl font-extrabold text-gray-900">Terms of Use</h1>
        <p>
          By accessing and using amitdharaniya.com, you agree to comply with
          these Terms of Use and all applicable laws and regulations.
        </p>
        <h2>Educational Information</h2>
        <p>
          Course details, batch schedules, and durations displayed on the
          website are subject to periodic updates. Please confirm final batch
          timings and enrollment criteria directly with our admissions office.
        </p>
        <h2>User Conduct</h2>
        <p>
          You agree not to misuse website forms, submit false information, or
          attempt unauthorized access to administrative areas.
        </p>
        <p>
          For clarifications, write to{" "}
          <a href="mailto:ceo@amitdharaniya.com">ceo@amitdharaniya.com</a>.
        </p>
      </article>
    </PublicShell>
  );
}
