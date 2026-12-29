import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";

export async function GET(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;

  const sp = new URL(request.url).searchParams;
  const formType = sp.get("form_type") || "all";
  const q = sp.get("q")?.trim() || "";
  const fromDate = sp.get("from") || "";
  const toDate = sp.get("to") || "";
  const sort = sp.get("sort") === "asc" ? true : false;

  let query = ctx.db
    .from("form_submissions")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: sort });

  if (formType !== "all") {
    query = query.eq("form_type", formType);
  }
  if (q) {
    const clean = q.replace(/[%,]/g, "");
    query = query.or(
      `name.ilike.%${clean}%,email.ilike.%${clean}%,phone.ilike.%${clean}%,source.ilike.%${clean}%`
    );
  }
  if (fromDate) query = query.gte("created_at", `${fromDate}T00:00:00.000Z`);
  if (toDate) query = query.lte("created_at", `${toDate}T23:59:59.999Z`);

  const { data, count, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data ?? [], total: count ?? 0 });
}
