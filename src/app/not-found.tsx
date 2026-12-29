import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-6xl font-extrabold text-orange-500">404</p>
        <h1 className="mt-3 text-2xl font-bold text-gray-900 md:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-2 max-w-md text-sm text-gray-600">
          The page you are looking for might have been moved or does not exist.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/"
            className="rounded-lg bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Back to Home
          </Link>
          <Link
            href="/courses"
            className="rounded-lg border border-orange-300 px-6 py-2.5 text-sm font-semibold text-orange-500 hover:bg-orange-50"
          >
            Explore Courses
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
