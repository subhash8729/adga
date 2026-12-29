export type AdminRole = "super_admin" | "admin" | "editor";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string | null;
  role: AdminRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface CourseScheduleRow {
  days: string;
  time: string;
  subject: string;
  focus: string;
}

export interface CourseLevelCard {
  level: string;
  papers: string;
  notes?: string;
}

export interface Course {
  id: string;
  name: string;
  slug: string;
  category_id: string | null;
  instructor_id: string | null;
  course_type: string;
  route_prefix: string;
  display_order: number;
  is_active: boolean;
  badge_color: string | null;
  tagline: string | null;
  short_description: string | null;
  full_description: string | null;
  image_url: string | null;
  logo_url?: string | null;
  icon_name?: string | null;
  cta_text: string;
  cta_href: string | null;
  enquiry_button_text: string;
  seo_title: string | null;
  seo_description: string | null;
  duration: string | null;
  learning_mode: string | null;
  batch_start_text: string | null;
  study_cycle: string | null;
  knowledge_cycle: string | null;
  fee_summary: string | null;
  benefits: string[];
  features: string[];
  delivery_modes: string[];
  syllabus: string[];
  level_cards: CourseLevelCard[];
  schedule_rows: CourseScheduleRow[];
  eligibility: string | null;
  placement_info: string | null;
  faqs: CourseFaq[];
  popup_enabled: boolean;
  popup_title: string | null;
  popup_subtitle: string | null;
  popup_cta_text: string | null;
  created_at: string;
  updated_at: string;
  category?: CourseCategory | null;
}

export interface CourseBatch {
  id: string;
  course_id: string;
  batch_name: string;
  location: string | null;
  learning_mode: "Online" | "Offline" | "Hybrid";
  start_date: string | null;
  timing: string | null;
  schedule_days: string | null;
  seats_label: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type ArticleStatus = "draft" | "scheduled" | "published";

export interface Article {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  content_html: string;
  featured_image_url: string | null;
  gallery_images: string[];
  category_id: string | null;
  author_name: string;
  author_role: string | null;
  status: ArticleStatus;
  focus_keyword: string | null;
  secondary_keyword: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  canonical_url: string | null;
  scheduled_at: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: ArticleCategory | null;
  tags?: string[];
}

export interface NewsflashItem {
  id: string;
  message: string;
  link_url: string | null;
  cta_label: string | null;
  category: string | null;
  priority: number;
  is_active: boolean;
  start_date: string | null;
  expiry_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Referral {
  id: string;
  title: string;
  referral_code: string | null;
  description: string | null;
  referred_by: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  notes: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string | null;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  applicable_course_ids: string[];
  usage_limit: number | null;
  used_count: number;
  valid_from: string | null;
  valid_until: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string | null;
  file_url: string;
  file_name: string | null;
  file_size_bytes: number | null;
  mime_type: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FormSubmission {
  id: string;
  form_type: string;
  source: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  course: string | null;
  location: string | null;
  message: string | null;
  metadata: Record<string, unknown>;
  ip_address: string | null;
  user_agent: string | null;
  status: "new" | "contacted" | "closed" | "spam";
  created_at: string;
}

export interface SiteSettings {
  id: number;
  site_name: string;
  logo_url: string | null;
  mobile_logo_url: string | null;
  favicon_url: string | null;
  contact_email: string;
  secondary_email: string | null;
  contact_phone: string;
  secondary_phone: string | null;
  whatsapp_number: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  header_cta_text: string | null;
  header_cta_href: string | null;
  footer_about: string | null;
  dehradun_address: string | null;
  chandigarh_address: string | null;
  updated_at?: string;
}

export interface MediaAsset {
  id: string;
  bucket: string;
  storage_path: string;
  public_url: string;
  file_name: string;
  mime_type: string | null;
  size_bytes: number | null;
  alt_text: string | null;
  uploaded_by: string | null;
  created_at: string;
}
