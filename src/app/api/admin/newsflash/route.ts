import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { newsflashSchema } from "@/lib/validation/schemas";

export async function GET() {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { data, error } = await ctx.db
    .from("newsflash")
    .select("*")
    .order("priority", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const body = await request.json();
  const parsed = newsflashSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid newsflash item" },
      { status: 400 }
    );
  }
  const v = parsed.data;
  const { data, error } = await ctx.db
    .from("newsflash")
    .insert({
      ...v,
      link_url: v.link_url || null,
      cta_label: v.cta_label || null,
      start_date: v.start_date || null,
      expiry_date: v.expiry_date || null,
    })
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data }, { status: 201 });
}
