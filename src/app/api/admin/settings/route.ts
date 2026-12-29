import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";

export async function GET() {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { data, error } = await ctx.db
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data });
}

export async function PUT(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const body = await request.json();

  const allowedFields = [
    "site_name",
    "logo_url",
    "mobile_logo_url",
    "favicon_url",
    "contact_email",
    "secondary_email",
    "contact_phone",
    "secondary_phone",
    "whatsapp_number",
    "facebook_url",
    "instagram_url",
    "linkedin_url",
    "youtube_url",
    "header_cta_text",
    "header_cta_href",
    "footer_about",
    "dehradun_address",
    "chandigarh_address",
  ];

  const payload: Record<string, unknown> = { id: 1 };
  for (const key of allowedFields) {
    if (key in body) payload[key] = body[key];
  }

  const { data, error } = await ctx.db
    .from("site_settings")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data });
}
