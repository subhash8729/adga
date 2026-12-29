import { Resend } from "resend";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

interface SendEmailInput {
  to: string | string[];
  subject: string;
  html: string;
  templateName: string;
  relatedSubmissionId?: string | null;
}

export async function sendTransactionalEmail(input: SendEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress = process.env.EMAIL_FROM_ADDRESS || "no-reply@amitdharaniya.com";
  const fromName = process.env.EMAIL_FROM_NAME || "Amit Dharaniya Global Academy";
  const recipients = Array.isArray(input.to) ? input.to : [input.to];
  const adminDb = createAdminSupabaseClient();

  if (!apiKey || apiKey.includes("xxxx")) {
    // Gracefully skip if Resend is not yet configured so form submissions still succeed.
    if (adminDb) {
      await adminDb.from("email_logs").insert({
        recipient: recipients.join(", "),
        subject: input.subject,
        template_name: input.templateName,
        related_submission_id: input.relatedSubmissionId ?? null,
        provider: "resend",
        status: "skipped",
        error_message: "RESEND_API_KEY not configured",
      });
    }
    return { ok: false, skipped: true };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: `${fromName} <${fromAddress}>`,
      to: recipients,
      subject: input.subject,
      html: input.html,
    });

    if (error) {
      if (adminDb) {
        await adminDb.from("email_logs").insert({
          recipient: recipients.join(", "),
          subject: input.subject,
          template_name: input.templateName,
          related_submission_id: input.relatedSubmissionId ?? null,
          provider: "resend",
          status: "failed",
          error_message: error.message,
        });
      }
      return { ok: false, error: error.message };
    }

    if (adminDb) {
      await adminDb.from("email_logs").insert({
        recipient: recipients.join(", "),
        subject: input.subject,
        template_name: input.templateName,
        related_submission_id: input.relatedSubmissionId ?? null,
        provider: "resend",
        provider_message_id: data?.id ?? null,
        status: "sent",
      });
    }

    return { ok: true, id: data?.id };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown email error";
    if (adminDb) {
      await adminDb.from("email_logs").insert({
        recipient: recipients.join(", "),
        subject: input.subject,
        template_name: input.templateName,
        related_submission_id: input.relatedSubmissionId ?? null,
        provider: "resend",
        status: "failed",
        error_message: msg,
      });
    }
    return { ok: false, error: msg };
  }
}

export function renderAdminLeadEmail(data: {
  formType: string;
  source: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  course?: string | null;
  location?: string | null;
  message?: string | null;
}) {
  const rows = [
    ["Form Type", data.formType],
    ["Source", data.source],
    ["Name", data.name || "—"],
    ["Email", data.email || "—"],
    ["Phone", data.phone || "—"],
    ["Course", data.course || "—"],
    ["Location", data.location || "—"],
    ["Message", data.message || "—"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb;width:150px;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${escapeHtml(v)}</td></tr>`
    )
    .join("");

  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#111827;">
    <div style="background:#c2410c;padding:20px 24px;border-radius:8px 8px 0 0;">
      <h2 style="margin:0;color:#ffffff;font-size:20px;">New Lead — Amit Dharaniya Global Academy</h2>
    </div>
    <div style="padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
      <p style="margin-top:0;">A new <strong>${escapeHtml(data.formType)}</strong> submission has been received.</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">${rows}</table>
      <p style="margin-top:20px;font-size:12px;color:#6b7280;">View all submissions inside your ADGA Admin Panel.</p>
    </div>
  </div>`;
}

export function renderVisitorAckEmail(data: {
  name?: string | null;
  formType: string;
}) {
  const greeting = data.name ? `Hi ${escapeHtml(data.name)},` : "Hello,";
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#111827;">
    <div style="background:#c2410c;padding:20px 24px;border-radius:8px 8px 0 0;">
      <h2 style="margin:0;color:#ffffff;font-size:20px;">Amit Dharaniya Global Academy</h2>
    </div>
    <div style="padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
      <p>${greeting}</p>
      <p>Thank you for reaching out to Amit Dharaniya Global Academy regarding <strong>${escapeHtml(data.formType)}</strong>.</p>
      <p>Our admissions team has received your details and will get back to you shortly. For immediate assistance, you can reach us at <strong>+91-9119755757</strong> or <strong>ceo@amitdharaniya.com</strong>.</p>
      <p style="margin-bottom:0;">Warm regards,<br/><strong>Team ADGA</strong></p>
    </div>
  </div>`;
}
