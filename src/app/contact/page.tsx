import { Mail, MapPin, Phone } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { BookAppointmentForm } from "@/components/forms/BookAppointmentForm";
import { getSiteSettings } from "@/services/public-data";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Us | Amit Dharaniya Global Academy",
  description:
    "Contact ADGA campuses in Dehradun and Chandigarh, book an appointment, or reach our admissions team by phone or email.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 text-center md:px-10">
        <h1 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
          Get in <span className="text-orange-500">Touch</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-700">
          Book an appointment at our Dehradun or Chandigarh campus, or connect
          with our admissions team online.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Book Appointment Form */}
          <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-gray-100">
            <h2 className="mb-2 text-2xl font-bold text-orange-500">
              Book an Appointment
            </h2>
            <p className="mb-6 text-sm text-gray-600">
              Fill out the form below and our counsellor will schedule your
              session.
            </p>
            <BookAppointmentForm />
          </div>

          {/* Office Information */}
          <div className="space-y-6">
            {/* Dehradun Office */}
            <div className="rounded-2xl border border-orange-100 bg-orange-50/40 p-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                <MapPin className="h-5 w-5 text-orange-500" />
                Dehradun Office
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                {settings.dehradun_address}
              </p>
              <div className="mt-4 space-y-2 text-sm text-gray-800">
                <a
                  href={`tel:${settings.contact_phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-2 hover:text-orange-500"
                >
                  <Phone className="h-4 w-4 text-orange-500" />
                  {settings.contact_phone}
                </a>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="flex items-center gap-2 hover:text-orange-500"
                >
                  <Mail className="h-4 w-4 text-orange-500" />
                  {settings.contact_email}
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-orange-200">
                <iframe
                  title="ADGA Dehradun Campus Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3433.097743843578!2d78.0722305!3d30.3817389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d70f28794143%3A0x150ba40f9381283b!2sAmit%20Dharaniya%20Global%20Academy%20(ACCA)!5e0!3m2!1sen!2sin!4v1692949585123!5m2!1sen!2sin"
                  width="100%"
                  height="220"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0"
                />
              </div>
            </div>

            {/* Chandigarh Office */}
            <div className="rounded-2xl border border-orange-100 bg-orange-50/40 p-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                <MapPin className="h-5 w-5 text-orange-500" />
                Chandigarh Office
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                {settings.chandigarh_address}
              </p>
              <div className="mt-4 space-y-2 text-sm text-gray-800">
                <a
                  href="tel:+919871860029"
                  className="flex items-center gap-2 hover:text-orange-500"
                >
                  <Phone className="h-4 w-4 text-orange-500" />
                  +91-9871860029
                </a>
                <a
                  href="tel:+919899106529"
                  className="flex items-center gap-2 hover:text-orange-500"
                >
                  <Phone className="h-4 w-4 text-orange-500" />
                  +91-9899106529
                </a>
                <a
                  href={`mailto:${settings.secondary_email || "admin@amitdharaniya.com"}`}
                  className="flex items-center gap-2 hover:text-orange-500"
                >
                  <Mail className="h-4 w-4 text-orange-500" />
                  {settings.secondary_email || "admin@amitdharaniya.com"}
                </a>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-orange-200">
                <iframe
                  title="ADGA Chandigarh Campus Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4586.797422588729!2d76.8261713!3d30.6229019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f95442b18896d%3A0x1af1a1aba4a9cd61!2sAmit%20Dharaniya%20Global%20Academy%20(ACCA)!5e1!3m2!1sen!2sin!4v1779413615681!5m2!1sen!2sin"
                  width="100%"
                  height="220"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
