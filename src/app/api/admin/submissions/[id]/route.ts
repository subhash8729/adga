import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const body = await request.json();
  const status = body.status;
  if (!["new", "contacted", "closed", "spam"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const { data, error } = await ctx.db
    .from("form_submissions")
    .update({ status })
    .eq("id", id)
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const { id } = await context.params;
  const { error } = await ctx.db.from("form_submissions").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
