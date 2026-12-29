import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/metadata";
import {
  getPublishedArticles,
  getPublishedCourses,
} from "@/services/public-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/amitdharaniya",
    "/accaworld",
    "/courses",
    "/life-at-adga",
    "/resources",
    "/blogs",
    "/contact",
    "/consultation",
    "/guidelines/copyright",
    "/guidelines/privacy",
    "/guidelines/terms",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === "" || path === "/blogs" ? "daily" : "weekly") as
      | "daily"
      | "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const [courses, { articles }] = await Promise.all([
    getPublishedCourses(),
    getPublishedArticles({ pageSize: 100 }),
  ]);

  const courseRoutes = courses.map((course) => ({
    url: `${SITE_URL}/courses/${course.slug}`,
    lastModified: new Date(course.updated_at || Date.now()),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${SITE_URL}/blogs/${article.slug}`,
    lastModified: new Date(article.updated_at || Date.now()),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...courseRoutes, ...articleRoutes];
}
