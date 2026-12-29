-- =====================================================================
-- Amit Dharaniya Global Academy (ADGA) — Complete PostgreSQL Schema
-- Run this migration in Supabase SQL Editor or via Supabase CLI.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Helper: Updated At Trigger
-- ---------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 1. Admin Profiles & Authorization Helper
-- ---------------------------------------------------------------------
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'admin' check (role in ('super_admin', 'admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.handle_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin', 'editor')
  );
$$;

-- ---------------------------------------------------------------------
-- 2. Reusable Categories (for courses, articles, resources)
-- ---------------------------------------------------------------------
create table if not exists public.course_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_course_categories_updated_at
  before update on public.course_categories
  for each row execute function public.handle_updated_at();

create table if not exists public.article_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_article_categories_updated_at
  before update on public.article_categories
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 3. Instructors
-- ---------------------------------------------------------------------
create table if not exists public.course_instructors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text,
  bio text,
  photo_url text,
  linkedin_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_course_instructors_updated_at
  before update on public.course_instructors
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 4. Courses & Batches (Enquiry-only — NO checkout / payment fields)
-- ---------------------------------------------------------------------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category_id uuid references public.course_categories(id) on delete restrict,
  instructor_id uuid references public.course_instructors(id) on delete set null,
  course_type text not null default 'ACCA',
  route_prefix text not null default '/courses',
  display_order integer not null default 0,
  is_active boolean not null default true,
  badge_color text default '#c2410c',
  tagline text,
  short_description text,
  full_description text,
  image_url text,
  cta_text text not null default 'Apply Now',
  cta_href text,
  enquiry_button_text text not null default 'Enquire Now',
  seo_title text,
  seo_description text,
  duration text,
  learning_mode text,
  batch_start_text text,
  study_cycle text,
  knowledge_cycle text,
  fee_summary text,
  benefits text[] not null default '{}',
  features text[] not null default '{}',
  delivery_modes text[] not null default '{}',
  syllabus text[] not null default '{}',
  level_cards jsonb not null default '[]'::jsonb,
  schedule_rows jsonb not null default '[]'::jsonb,
  eligibility text,
  placement_info text,
  faqs jsonb not null default '[]'::jsonb,
  popup_enabled boolean not null default false,
  popup_title text,
  popup_subtitle text,
  popup_cta_text text,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_courses_category on public.courses(category_id);
create index if not exists idx_courses_active_order on public.courses(is_active, display_order);

create trigger trg_courses_updated_at
  before update on public.courses
  for each row execute function public.handle_updated_at();

create table if not exists public.course_batches (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  batch_name text not null,
  location text,
  learning_mode text not null default 'Hybrid' check (learning_mode in ('Online', 'Offline', 'Hybrid')),
  start_date date,
  timing text,
  schedule_days text,
  seats_label text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_course_batches_course on public.course_batches(course_id);

create trigger trg_course_batches_updated_at
  before update on public.course_batches
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 5. Articles / Blogs & Tags
-- ---------------------------------------------------------------------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text,
  content_html text not null default '',
  featured_image_url text,
  gallery_images text[] not null default '{}',
  category_id uuid references public.article_categories(id) on delete restrict,
  author_name text not null default 'Amit Dharaniya',
  author_role text default 'Founder & Lead Mentor, ADGA',
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  focus_keyword text,
  secondary_keyword text,
  seo_title text,
  seo_description text,
  og_image_url text,
  canonical_url text,
  scheduled_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_articles_status_published on public.articles(status, published_at desc);
create index if not exists idx_articles_category on public.articles(category_id);

create trigger trg_articles_updated_at
  before update on public.articles
  for each row execute function public.handle_updated_at();

create table if not exists public.article_tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create table if not exists public.article_tag_map (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.article_tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

-- ---------------------------------------------------------------------
-- 6. Newsflash Announcements
-- ---------------------------------------------------------------------
create table if not exists public.newsflash (
  id uuid primary key default gen_random_uuid(),
  message text not null,
  link_url text,
  cta_label text,
  category text default 'Announcement',
  priority integer not null default 0,
  is_active boolean not null default true,
  start_date timestamptz,
  expiry_date timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_newsflash_active on public.newsflash(is_active, priority);

create trigger trg_newsflash_updated_at
  before update on public.newsflash
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 7. Referrals
-- ---------------------------------------------------------------------
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  referral_code text unique,
  description text,
  referred_by text,
  contact_email text,
  contact_phone text,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_referrals_updated_at
  before update on public.referrals
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 8. Promotional Coupons (Informational ONLY — no checkout)
-- ---------------------------------------------------------------------
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text,
  discount_type text not null default 'percentage' check (discount_type in ('percentage', 'fixed')),
  discount_value numeric(10, 2) not null default 0,
  applicable_course_ids uuid[] not null default '{}',
  usage_limit integer,
  used_count integer not null default 0,
  valid_from timestamptz,
  valid_until timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_coupons_updated_at
  before update on public.coupons
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 9. Resources (Downloadable PDFs, Study Guides, Brochures)
-- ---------------------------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Study Guides',
  description text,
  file_url text not null,
  file_name text,
  file_size_bytes bigint,
  mime_type text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_resources_active on public.resources(is_active, display_order);

create trigger trg_resources_updated_at
  before update on public.resources
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 10. Form Submissions & Newsletter Subscribers
-- ---------------------------------------------------------------------
create table if not exists public.form_submissions (
  id uuid primary key default gen_random_uuid(),
  form_type text not null,
  source text not null,
  name text,
  email text,
  phone text,
  course text,
  location text,
  message text,
  metadata jsonb not null default '{}'::jsonb,
  ip_address text,
  user_agent text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed', 'spam')),
  created_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_form_submissions_type_date on public.form_submissions(form_type, created_at desc);
create index if not exists idx_form_submissions_email on public.form_submissions(email);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'footer_subscribe_form',
  is_subscribed boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_newsletter_updated_at
  before update on public.newsletter_subscribers
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 11. Site Settings (Logo, Contact, Socials, CTA, Footer)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  site_name text not null default 'Amit Dharaniya Global Academy',
  logo_url text default '/assets/logo.jpg',
  mobile_logo_url text default '/assets/logo.jpg',
  favicon_url text default '/assets/logo.jpg',
  contact_email text not null default 'ceo@amitdharaniya.com',
  secondary_email text default 'admin@amitdharaniya.com',
  contact_phone text not null default '+91-9119755757',
  secondary_phone text default '+91-9871860029',
  whatsapp_number text default '919119755757',
  facebook_url text default 'https://www.facebook.com/amitdharaniyaglobalacademy',
  instagram_url text default 'https://www.instagram.com/amitdharaniya_acca/',
  linkedin_url text default 'https://www.linkedin.com/company/amitdharaniyaglobalacademy/posts/?feedView=all',
  youtube_url text default 'https://www.youtube.com/@amitdharaniyaglobalacademy',
  header_cta_text text default 'Book Demo',
  header_cta_href text default '/consultation',
  footer_about text default 'Amit Dharaniya is not just a finance educator. He is one of India''s first IFRS corporate trainers, a mentor with more than 35 years of experience, & a trusted name in the ACCA community.',
  dehradun_address text default 'Amit Dharaniya Global Academy, Above State Bank of India, Mussoorie Diversion Road, Malsi, Dehradun 248001',
  chandigarh_address text default 'Third Floor, Tower 5 Maya Magnesia, SCO 18, Ambala - Chandigarh Expy, opposite Dhillon Plaza and Hop Up, Zirakpur, Chandigarh, Punjab 140603',
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

-- ---------------------------------------------------------------------
-- 12. Media Assets Library
-- ---------------------------------------------------------------------
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  bucket text not null default 'media',
  storage_path text not null unique,
  public_url text not null,
  file_name text not null,
  mime_type text,
  size_bytes bigint,
  alt_text text,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- ---------------------------------------------------------------------
-- 13. Email Logs
-- ---------------------------------------------------------------------
create table if not exists public.email_logs (
  id uuid primary key default gen_random_uuid(),
  recipient text not null,
  subject text not null,
  template_name text not null,
  related_submission_id uuid references public.form_submissions(id) on delete set null,
  provider text not null default 'resend',
  provider_message_id text,
  status text not null check (status in ('sent', 'failed', 'skipped')),
  error_message text,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

alter table public.admin_profiles enable row level security;
alter table public.course_categories enable row level security;
alter table public.article_categories enable row level security;
alter table public.course_instructors enable row level security;
alter table public.courses enable row level security;
alter table public.course_batches enable row level security;
alter table public.articles enable row level security;
alter table public.article_tags enable row level security;
alter table public.article_tag_map enable row level security;
alter table public.newsflash enable row level security;
alter table public.referrals enable row level security;
alter table public.coupons enable row level security;
alter table public.resources enable row level security;
alter table public.form_submissions enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.email_logs enable row level security;

-- admin_profiles: Only active admins can view; super_admin or self-read
create policy "Admins can read own profile" on public.admin_profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "Only admins can manage admin_profiles" on public.admin_profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Public READ active/published content; Admin FULL access
create policy "Public read active course categories" on public.course_categories
  for select using (is_active = true or public.is_admin());
create policy "Admins manage course categories" on public.course_categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active article categories" on public.article_categories
  for select using (is_active = true or public.is_admin());
create policy "Admins manage article categories" on public.article_categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active instructors" on public.course_instructors
  for select using (is_active = true or public.is_admin());
create policy "Admins manage instructors" on public.course_instructors
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active courses" on public.courses
  for select using (is_active = true or public.is_admin());
create policy "Admins manage courses" on public.courses
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active batches" on public.course_batches
  for select using (is_active = true or public.is_admin());
create policy "Admins manage batches" on public.course_batches
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read published articles" on public.articles
  for select using (
    (status = 'published' and (published_at is null or published_at <= now()))
    or (status = 'scheduled' and scheduled_at is not null and scheduled_at <= now())
    or public.is_admin()
  );
create policy "Admins manage articles" on public.articles
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read article tags" on public.article_tags
  for select using (true);
create policy "Admins manage article tags" on public.article_tags
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read article tag map" on public.article_tag_map
  for select using (true);
create policy "Admins manage article tag map" on public.article_tag_map
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active newsflash" on public.newsflash
  for select using (
    (is_active = true
      and (start_date is null or start_date <= now())
      and (expiry_date is null or expiry_date >= now()))
    or public.is_admin()
  );
create policy "Admins manage newsflash" on public.newsflash
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage referrals" on public.referrals
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active coupons" on public.coupons
  for select using (is_active = true or public.is_admin());
create policy "Admins manage coupons" on public.coupons
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read active resources" on public.resources
  for select using (is_active = true or public.is_admin());
create policy "Admins manage resources" on public.resources
  for all using (public.is_admin()) with check (public.is_admin());

-- Form submissions: Public INSERT only; Admin SELECT/UPDATE/DELETE
create policy "Public can submit forms" on public.form_submissions
  for insert with check (true);
create policy "Admins manage form submissions" on public.form_submissions
  for select using (public.is_admin());
create policy "Admins update form submissions" on public.form_submissions
  for update using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete form submissions" on public.form_submissions
  for delete using (public.is_admin());

create policy "Public can subscribe newsletter" on public.newsletter_subscribers
  for insert with check (true);
create policy "Admins manage newsletter subscribers" on public.newsletter_subscribers
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read site settings" on public.site_settings
  for select using (true);
create policy "Admins manage site settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read media assets" on public.media_assets
  for select using (true);
create policy "Admins manage media assets" on public.media_assets
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins view email logs" on public.email_logs
  for all using (public.is_admin()) with check (public.is_admin());
