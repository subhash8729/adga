import { PublicShell } from "@/components/layout/PublicShell";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | ADGA",
  description: "Privacy policy explaining how Amit Dharaniya Global Academy collects and protects your personal information.",
  path: "/guidelines/privacy",
});

export default function PrivacyPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-4xl px-4 py-14 md:px-8 prose-article">
        <h1 className="text-3xl font-extrabold text-gray-900">Privacy Policy</h1>
        <p>
          Amit Dharaniya Global Academy (&ldquo;ADGA&rdquo;) values your privacy
          and is committed to protecting the personal details you share through
          our forms, consultations, and newsletter subscriptions.
        </p>
        <h2>Information We Collect</h2>
        <p>
          We collect information you voluntarily submit such as your name, email
          address, phone number, preferred campus, and course interest when you
          request a demo, book an appointment, subscribe to our newsletter, or
          submit an enquiry.
        </p>
        <h2>How We Use Information</h2>
        <ul>
          <li>To respond to your course enquiries and schedule demo sessions.</li>
          <li>To send requested brochures, timetables, and updates.</li>
          <li>To improve our academic programs and website experience.</li>
        </ul>
        <h2>Data Protection</h2>
        <p>
          Form submissions are stored securely and accessible only to authorized
          ADGA administrators. We do not sell your personal information to third
          parties.
        </p>
        <p>
          Questions? Contact us at{" "}
          <a href="mailto:ceo@amitdharaniya.com">ceo@amitdharaniya.com</a>.
        </p>
      </article>
    </PublicShell>
  );
}
