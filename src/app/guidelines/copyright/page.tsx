import { PublicShell } from "@/components/layout/PublicShell";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Copyright Disclaimer | ADGA",
  description: "Copyright disclaimer and intellectual property policy for Amit Dharaniya Global Academy.",
  path: "/guidelines/copyright",
});

export default function CopyrightPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-4xl px-4 py-14 md:px-8 prose-article">
        <h1 className="text-3xl font-extrabold text-gray-900">Copyright Disclaimer</h1>
        <p>
          All content, study materials, videos, graphics, logos, and course
          resources published on Amit Dharaniya Global Academy
          (amitdharaniya.com) are the intellectual property of Amit Dharaniya
          Global Academy unless otherwise stated.
        </p>
        <h2>Permitted Use</h2>
        <p>
          Visitors may view, download publicly provided resources, and print
          pages for personal, non-commercial educational use only.
        </p>
        <h2>Restrictions</h2>
        <p>
          Reproduction, redistribution, commercial exploitation, or unauthorized
          sharing of ADGA content without prior written permission is strictly
          prohibited.
        </p>
        <p>
          For copyright inquiries, please contact{" "}
          <a href="mailto:ceo@amitdharaniya.com">ceo@amitdharaniya.com</a>.
        </p>
      </article>
    </PublicShell>
  );
}
