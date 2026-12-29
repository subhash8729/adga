# Amit Dharaniya Global Academy (ADGA) — Website & Admin CMS

Complete Next.js (App Router) recreation of [amitdharaniya.com](https://amitdharaniya.com/) with a full Supabase-backed Admin CMS, transactional email notifications (Resend), CSV/PDF lead exports, dynamic SEO metadata, and JSON-LD structured data.

> **Important:** By design, there is **no payment gateway or checkout integration**. All courses display complete programme, batch, and schedule information with enquiry and Book Free Demo CTAs only.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (exact ADGA brand palette: `#c2410c`, `#9a3412`, `#f9d632`, `#4f2eff`)
- **Database / Auth / Storage:** Supabase (PostgreSQL with RLS, Supabase Auth, Supabase Storage)
- **Rich Text Editor:** Tiptap (headings, formatting, links, images, lists, quotes, YouTube embeds)
- **Validation & Security:** Zod, `sanitize-html`, server-side admin auth checks, rate limiting
- **Emails:** Resend (server-side only with `email_logs`)
- **Exports:** CSV (with formula-injection escaping) & PDF (`jspdf` + `jspdf-autotable`)
- **Icons:** Lucide React

## Local Setup

1. Install dependencies:
   ```bash
   cd amitdharaniya
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Fill in your Supabase and Resend credentials in `.env.local`:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (**server-only — never expose to browser**)
   - `ADMIN_EMAIL_ALLOWLIST` (optional comma-separated fallback)
   - `RESEND_API_KEY`, `EMAIL_FROM_ADDRESS`, `EMAIL_FROM_NAME`, `ADMIN_NOTIFICATION_EMAIL`
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   npm run start
   ```

## Supabase Database & Storage Setup

1. Open your Supabase project → **SQL Editor**.
2. Run [`supabase/migrations/0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql) to create all tables, indexes, triggers, `is_admin()` helper, and Row Level Security policies.
3. Run [`supabase/migrations/0002_storage_and_seed.sql`](./supabase/migrations/0002_storage_and_seed.sql) to create the `media` and `resources` public storage buckets, storage policies, default settings, categories, courses, newsflash announcements, and starter blog article.

## Admin Account Setup

1. In Supabase → **Authentication → Users**, create a user with your admin email and password (enable **Auto Confirm User**).
2. Copy the user's UUID and insert a row into `public.admin_profiles`:
   ```sql
   insert into public.admin_profiles (id, email, full_name, role, is_active)
   values ('<USER_UUID>', 'admin@amitdharaniya.com', 'ADGA Admin', 'super_admin', true);
   ```
3. Visit `/login` and sign in with that email and password.
4. All `/admin/*` routes and `/api/admin/*` endpoints strictly require an authenticated active admin profile (or allowlisted email).

## Routes

### Public Website
- `/` — Homepage (Newsflash ticker, Hero carousel, Why Choose Us, Course showcase, Stats counter, ACCA highlight, Mentor intro, Testimonials, Environment highlight, Live Sessions)
- `/amitdharaniya` — Mentor profile & biography
- `/accaworld` — World of ACCA & embedded guidance videos
- `/courses` — Dynamic course catalog with category filters
- `/courses/[slug]` — Course detail, syllabus, batches, weekly schedule, FAQs & enquiry modal
- `/life-at-adga` — Campuses (Dehradun & Chandigarh), culture & hybrid model
- `/resources` — Downloadable study guides, schedules, brochures & exam resources
- `/blogs` — Dynamic blog listing with search, category filter & pagination
- `/blogs/[slug]` — SEO-optimized article view with related posts & Article JSON-LD
- `/contact` — Book Appointment form, office addresses, phone/email & Google Maps
- `/consultation` — Book Free Demo Class form
- `/guidelines/copyright`, `/guidelines/privacy`, `/guidelines/terms` — Policy pages
- `/sitemap.xml` & `/robots.txt` — Auto-generated technical SEO endpoints

### Admin CMS (Protected)
- `/login` — Admin login
- `/admin` — Dashboard overview
- `/admin/articles` — All articles (`All`, `Drafts`, `Scheduled`, `Published`)
- `/admin/articles/create` & `/admin/articles/[id]` — Tiptap rich text article editor, SEO metadata, gallery images & preview
- `/admin/categories` — Article & Course category management
- `/admin/courses` — Course CMS, category table & batch scheduler
- `/admin/newsflash` — Newsflash CMS with live homepage ticker preview
- `/admin/referrals` — Referral management
- `/admin/coupons` — Promotional coupon codes (informational only)
- `/admin/resources` — Downloadable resource uploader & manager
- `/admin/submissions` (also `/admin/forms`) — Form submissions table, detail modal, filters, CSV & PDF export
- `/admin/settings` — Dynamic logos, favicon, contact info, socials, footer & addresses

## Vercel Deployment

1. Push `./amitdharaniya/` to a Git repository (ensure `.env.local` is not committed).
2. Import the repository in Vercel.
3. Add all variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy.
