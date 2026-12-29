import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";

export async function GET() {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;

  const [articles, courses, newsflash, submissions, resources, referrals, coupons] =
    await Promise.all([
      ctx.db.from("articles").select("id", { count: "exact", head: true }),
      ctx.db.from("courses").select("id", { count: "exact", head: true }),
      ctx.db.from("newsflash").select("id", { count: "exact", head: true }),
      ctx.db.from("form_submissions").select("id", { count: "exact", head: true }),
      ctx.db.from("resources").select("id", { count: "exact", head: true }),
      ctx.db.from("referrals").select("id", { count: "exact", head: true }),
      ctx.db.from("coupons").select("id", { count: "exact", head: true }),
    ]);

  const firstError =
    articles.error ||
    courses.error ||
    newsflash.error ||
    submissions.error ||
    resources.error ||
    referrals.error ||
    coupons.error;

  const dbError = firstError
    ? firstError.message ||
      `Database error (${firstError.code || "permission denied"}). Please run migration 0003_grants_and_course_logo.sql.`
    : null;

  return NextResponse.json({
    counts: {
      articles: articles.count ?? 0,
      courses: courses.count ?? 0,
      newsflash: newsflash.count ?? 0,
      submissions: submissions.count ?? 0,
      resources: resources.count ?? 0,
      referrals: referrals.count ?? 0,
      coupons: coupons.count ?? 0,
    },
    ...(dbError ? { dbError } : {}),
  });
}
