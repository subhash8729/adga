import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";
import { referralSchema } from "@/lib/validation/schemas";

export async function GET() {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { data, error } = await ctx.db
    .from("referrals")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const body = await request.json();
  const parsed = referralSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid referral data" },
      { status: 400 }
    );
  }
  const v = parsed.data;
  const { data, error } = await ctx.db
    .from("referrals")
    .insert({
      ...v,
      referral_code: v.referral_code || null,
      contact_email: v.contact_email || null,
    })
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data }, { status: 201 });
}
