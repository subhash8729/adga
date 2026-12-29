import { z } from "zod";

export const formSubmissionSchema = z.object({
  form_type: z.enum([
    "Newsletter Subscribe",
    "Book Demo",
    "Book Appointment",
    "Contact Enquiry",
    "Course Enquiry",
    "Consultation",
  ]),
  source: z.string().min(1).max(100),
  name: z.string().trim().max(120).optional().nullable(),
  email: z.string().trim().email("Please enter a valid email address").max(160).optional().nullable(),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid phone number")
    .optional()
    .nullable()
    .or(z.literal("")),
  course: z.string().trim().max(120).optional().nullable(),
  location: z.string().trim().max(120).optional().nullable(),
  message: z.string().trim().max(2000).optional().nullable(),
  metadata: z.record(z.unknown()).optional(),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(160),
  source: z.string().trim().max(100).default("footer_subscribe_form"),
});

export const articleSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(220),
  slug: z.string().trim().min(2).max(240),
  short_description: z.string().trim().max(500).optional().nullable(),
  content_html: z.string().min(1, "Article content is required"),
  featured_image_url: z.string().trim().optional().nullable(),
  gallery_images: z.array(z.string()).optional(),
  category_id: z.string().uuid().optional().nullable().or(z.literal("")),
  author_name: z.string().trim().min(1).max(120).default("Amit Dharaniya"),
  author_role: z.string().trim().max(160).optional().nullable(),
  status: z.enum(["draft", "scheduled", "published"]).default("draft"),
  focus_keyword: z.string().trim().max(120).optional().nullable(),
  secondary_keyword: z.string().trim().max(120).optional().nullable(),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  og_image_url: z.string().trim().optional().nullable(),
  canonical_url: z.string().trim().optional().nullable(),
  scheduled_at: z.string().optional().nullable(),
  tags: z.array(z.string()).optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  slug: z.string().trim().min(1, "Slug is required").max(120),
  description: z.string().trim().max(500).optional().nullable(),
  image_url: z.string().trim().optional().nullable(),
  display_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});

export const courseSchema = z.object({
  name: z.string().trim().min(2, "Course name is required").max(180),
  slug: z.string().trim().min(2).max(180),
  category_id: z.string().uuid().optional().nullable().or(z.literal("")),
  course_type: z.string().trim().min(1).max(60).default("ACCA"),
  route_prefix: z.string().trim().default("/courses"),
  display_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
  badge_color: z.string().trim().max(30).optional().nullable(),
  tagline: z.string().trim().max(220).optional().nullable(),
  short_description: z.string().trim().max(500).optional().nullable(),
  full_description: z.string().trim().optional().nullable(),
  image_url: z.string().trim().optional().nullable(),
  logo_url: z.string().trim().optional().nullable(),
  icon_name: z.string().trim().max(40).optional().nullable(),
  cta_text: z.string().trim().max(60).default("Apply Now"),
  cta_href: z.string().trim().max(220).optional().nullable(),
  enquiry_button_text: z.string().trim().max(60).default("Enquire Now"),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  duration: z.string().trim().max(120).optional().nullable(),
  learning_mode: z.string().trim().max(120).optional().nullable(),
  batch_start_text: z.string().trim().max(220).optional().nullable(),
  study_cycle: z.string().trim().max(220).optional().nullable(),
  knowledge_cycle: z.string().trim().max(220).optional().nullable(),
  fee_summary: z.string().trim().max(220).optional().nullable(),
  benefits: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  delivery_modes: z.array(z.string()).default([]),
  syllabus: z.array(z.string()).default([]),
  eligibility: z.string().trim().optional().nullable(),
  placement_info: z.string().trim().optional().nullable(),
  faqs: z
    .array(z.object({ question: z.string(), answer: z.string() }))
    .default([]),
  schedule_rows: z
    .array(
      z.object({
        days: z.string(),
        time: z.string(),
        subject: z.string(),
        focus: z.string(),
      })
    )
    .default([]),
  popup_enabled: z.boolean().default(false),
  popup_title: z.string().trim().max(180).optional().nullable(),
  popup_subtitle: z.string().trim().max(320).optional().nullable(),
  popup_cta_text: z.string().trim().max(60).optional().nullable(),
});

export const newsflashSchema = z.object({
  message: z.string().trim().min(3, "Message is required").max(400),
  link_url: z.string().trim().max(300).optional().nullable(),
  cta_label: z.string().trim().max(60).optional().nullable(),
  category: z.string().trim().max(60).optional().nullable(),
  priority: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
  start_date: z.string().optional().nullable(),
  expiry_date: z.string().optional().nullable(),
});

export const referralSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(160),
  referral_code: z.string().trim().max(60).optional().nullable(),
  description: z.string().trim().max(1000).optional().nullable(),
  referred_by: z.string().trim().max(120).optional().nullable(),
  contact_email: z.string().trim().email().optional().nullable().or(z.literal("")),
  contact_phone: z.string().trim().max(30).optional().nullable(),
  notes: z.string().trim().max(1000).optional().nullable(),
  is_active: z.boolean().default(true),
});

export const couponSchema = z.object({
  code: z.string().trim().min(2, "Coupon code is required").max(40).transform((v) => v.toUpperCase()),
  description: z.string().trim().max(500).optional().nullable(),
  discount_type: z.enum(["percentage", "fixed"]).default("percentage"),
  discount_value: z.coerce.number().min(0),
  applicable_course_ids: z.array(z.string()).default([]),
  usage_limit: z.coerce.number().int().min(0).optional().nullable(),
  valid_from: z.string().optional().nullable(),
  valid_until: z.string().optional().nullable(),
  is_active: z.boolean().default(true),
});

export const resourceSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(180),
  slug: z.string().trim().min(2).max(200),
  category: z.string().trim().min(1).max(100),
  description: z.string().trim().max(600).optional().nullable(),
  file_url: z.string().trim().min(1, "File URL is required"),
  file_name: z.string().trim().optional().nullable(),
  file_size_bytes: z.number().int().optional().nullable(),
  mime_type: z.string().trim().optional().nullable(),
  display_order: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});
