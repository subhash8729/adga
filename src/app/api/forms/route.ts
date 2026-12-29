import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formSubmissionSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/security/rate-limit";
import {
  renderAdminLeadEmail,
  renderVisitorAckEmail,
  sendTransactionalEmail,
} from "@/lib/email/resend";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous";

    const rl = checkRateLimit(`form:${ip}`, 12, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const parsed = formSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check the form fields and try again.",
        },
        { status: 400 }
      );
    }

    const payload = parsed.data;
    const userAgent = request.headers.get("user-agent") || null;

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Database is not configured yet. Please add Supabase credentials in .env.local.",
        },
        { status: 503 }
      );
    }

    const db = createAdminSupabaseClient() ?? (await createServerSupabaseClient());
    if (!db) {
      return NextResponse.json(
        { error: "Database connection unavailable." },
        { status: 503 }
      );
    }

    const { data: inserted, error } = await db
      .from("form_submissions")
      .insert({
        form_type: payload.form_type,
        source: payload.source,
        name: payload.name || null,
        email: payload.email || null,
        phone: payload.phone || null,
        course: payload.course || null,
        location: payload.location || null,
        message: payload.message || null,
        metadata: payload.metadata ?? {},
        ip_address: ip,
        user_agent: userAgent,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[form_submissions] insert error:", error.message);
      return NextResponse.json(
        { error: "Failed to save your submission. Please try again." },
        { status: 500 }
      );
    }

    // Also upsert newsletter_subscribers when subscribing
    if (
      payload.form_type === "Newsletter Subscribe" &&
      payload.email
    ) {
      await db.from("newsletter_subscribers").upsert(
        {
          email: payload.email.toLowerCase(),
          source: payload.source || "footer_subscribe_form",
          is_subscribed: true,
        },
        { onConflict: "email" }
      );
    }

    // Send emails asynchronously — never fail the response if email delivery fails
    const adminRecipient =
      process.env.ADMIN_NOTIFICATION_EMAIL || "ceo@amitdharaniya.com";

    await Promise.allSettled([
      sendTransactionalEmail({
        to: adminRecipient,
        subject: `[ADGA Lead] ${payload.form_type}${
          payload.name ? ` — ${payload.name}` : ""
        }`,
        html: renderAdminLeadEmail({
          formType: payload.form_type,
          source: payload.source,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          course: payload.course,
          location: payload.location,
          message: payload.message,
        }),
        templateName: "admin_lead_notification",
        relatedSubmissionId: inserted?.id ?? null,
      }),
      ...(payload.email
        ? [
            sendTransactionalEmail({
              to: payload.email,
              subject:
                payload.form_type === "Newsletter Subscribe"
                  ? "Welcome to Amit Dharaniya Global Academy Newsletter"
                  : `Thank you for your ${payload.form_type} request — ADGA`,
              html: renderVisitorAckEmail({
                name: payload.name,
                formType: payload.form_type,
              }),
              templateName: "visitor_acknowledgement",
              relatedSubmissionId: inserted?.id ?? null,
            }),
          ]
        : []),
    ]);

    return NextResponse.json(
      {
        ok: true,
        id: inserted?.id,
        message:
          payload.form_type === "Newsletter Subscribe"
            ? "Thank you for subscribing to our newsletter!"
            : "Thank you! Your request has been received. Our team will contact you shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/forms] error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
