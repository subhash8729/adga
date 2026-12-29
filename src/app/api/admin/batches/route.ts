import { NextRequest, NextResponse } from "next/server";
import { getAdminContext } from "@/lib/auth/admin-api";

export async function GET(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const courseId = new URL(request.url).searchParams.get("course_id");
  let query = ctx.db
    .from("course_batches")
    .select("*")
    .order("start_date", { ascending: true });
  if (courseId) query = query.eq("course_id", courseId);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const body = await request.json();
  if (!body.course_id || !body.batch_name) {
    return NextResponse.json(
      { error: "Course and batch name are required" },
      { status: 400 }
    );
  }
  const { data, error } = await ctx.db
    .from("course_batches")
    .insert({
      course_id: body.course_id,
      batch_name: body.batch_name,
      location: body.location || null,
      learning_mode: ["Online", "Offline", "Hybrid"].includes(body.learning_mode)
        ? body.learning_mode
        : "Hybrid",
      start_date: body.start_date || null,
      timing: body.timing || null,
      schedule_days: body.schedule_days || null,
      seats_label: body.seats_label || null,
      is_active: body.is_active !== false,
    })
    .select("*")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const ctx = await getAdminContext();
  if ("error" in ctx) return ctx.error;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Batch id required" }, { status: 400 });
  const { error } = await ctx.db.from("course_batches").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
