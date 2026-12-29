import { PublicShell } from "@/components/layout/PublicShell";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import {
  getActiveCourseCategories,
  getPublishedCourses,
} from "@/services/public-data";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "ACCA Course Programs, Fees & Duration | Online, Hybrid, Classroom",
  description:
    "Explore ADGA's ACCA programs (ELITE, GEMS, CHAMPION, EXPLORER) and CA Foundation: details on duration, batches, schedules, and flexible learning options.",
  path: "/courses",
});

export default async function CoursesPage() {
  const [courses, categories] = await Promise.all([
    getPublishedCourses(),
    getActiveCourseCategories(),
  ]);

  return (
    <PublicShell>
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50/70 px-4 py-14 text-center md:px-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold text-gray-900 md:text-5xl">
            Our <span className="text-orange-500">Courses</span>
          </h1>
          <p className="mt-4 text-base text-gray-700 md:text-lg">
            Explore our wide range of professional courses designed to enhance
            your skills and boost your career. Learn from experienced
            instructors with practical, hands-on training.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <CourseCatalog courses={courses} categories={categories} />
      </section>
    </PublicShell>
  );
}
