-- =====================================================================
-- Amit Dharaniya Global Academy (ADGA) — Storage Buckets & Seed Data
-- =====================================================================

-- Create public buckets for media images & downloadable resources
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('media', 'media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml', 'image/gif']),
  ('resources', 'resources', true, 52428800, array['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip', 'image/png', 'image/jpeg'])
on conflict (id) do nothing;

-- Storage RLS policies
drop policy if exists "Public read media bucket" on storage.objects;
create policy "Public read media bucket" on storage.objects
  for select using (bucket_id in ('media', 'resources'));

drop policy if exists "Admins upload media bucket" on storage.objects;
create policy "Admins upload media bucket" on storage.objects
  for insert with check (bucket_id in ('media', 'resources') and public.is_admin());

drop policy if exists "Admins update media bucket" on storage.objects;
create policy "Admins update media bucket" on storage.objects
  for update using (bucket_id in ('media', 'resources') and public.is_admin());

drop policy if exists "Admins delete media bucket" on storage.objects;
create policy "Admins delete media bucket" on storage.objects
  for delete using (bucket_id in ('media', 'resources') and public.is_admin());

-- Default Site Settings Row
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- Course Categories
insert into public.course_categories (name, slug, description, display_order, is_active) values
  ('ACCA', 'acca', 'Association of Chartered Certified Accountants global programs.', 1, true),
  ('CA', 'ca', 'Chartered Accountancy Foundation & preparation programs.', 2, true)
on conflict (slug) do nothing;

-- Article Categories
insert into public.article_categories (name, slug, description, display_order, is_active) values
  ('ACCA Guide', 'acca-guide', 'Guides and comparisons for ACCA aspirants.', 1, true),
  ('Career & Scope', 'career-scope', 'Global finance career pathways, salaries, and opportunities.', 2, true),
  ('IFRS Insights', 'ifrs-insights', 'Technical IFRS insights and corporate training perspectives.', 3, true),
  ('Exam Preparation', 'exam-preparation', 'Study tips, mock strategies, and revision guidance.', 4, true)
on conflict (slug) do nothing;

-- Default Instructor
insert into public.course_instructors (name, title, bio, photo_url, linkedin_url) values
  (
    'Amit Dharaniya',
    'Founder, Lead Mentor & India''s First IFRS Corporate Trainer',
    'With 35+ years of experience including leadership roles at KPMG, TMF Group, Axis Risk Consulting, and BDO India, Amit Dharaniya mentors students for global ACCA & IFRS careers.',
    '/assets/amit-dharaniya-1.jpg',
    'https://www.linkedin.com/in/amit-dharaniya/'
  )
on conflict do nothing;

-- Seed Courses (matching original amitdharaniya.com catalog — NO checkout/payments)
insert into public.courses (
  name, slug, category_id, course_type, route_prefix, display_order, is_active,
  badge_color, tagline, short_description, full_description, image_url,
  cta_text, enquiry_button_text, seo_title, seo_description,
  duration, learning_mode, batch_start_text, study_cycle, fee_summary,
  benefits, features, delivery_modes, syllabus, eligibility, placement_info, faqs
)
select
  'ELITE (MORNING) - Dehradun',
  'elite',
  id,
  'ACCA',
  '/courses',
  1,
  true,
  '#c2410c',
  'Full-Time Morning Program • Dehradun Campus',
  'New ACCA Batch commenced in Dehradun from 20th October 2026',
  'Elite is a specialized program for students joining ACCA after school (especially after X/XI and XII) willing to focus full time on ACCA. Fixed morning schedule Monday to Friday designed to complete ACCA within 3 years with residential and day boarding facilities at Dehradun. The first four exams run over 4 months and all other exams over 6 months with 160+ hours of guided mentorship.',
  '/assets/course-acca.jpeg',
  'Apply Now',
  'Book Free Demo',
  'Elite ACCA Program Dehradun (Morning Batch) | ADGA',
  'Specialized full-time ACCA morning batch in Dehradun with residential and day boarding options and 100% placement guarantee.',
  '3 Years (160+ hrs/paper)',
  'Offline & Online (Morning Model)',
  'New ACCA Batch commenced in Dehradun from 20th October 2026',
  'First 4 exams: 4 months • Other exams: 6 months',
  'Enquire for Fee Structure & Scholarship Options',
  array['Complete ACCA within 3 years', 'Residential & day boarding facility at Dehradun', '100% Placement Guarantee upon completion', '160+ hours of corporate-insight mentoring per paper'],
  array['Monday to Friday Morning Classes', 'Recorded Lectures & Backup Sessions', 'Dedicated Mentorship by Amit Dharaniya', 'Mock Exams & Revision Bootcamps'],
  array['Offline (Dehradun Campus)', 'Live Online (Morning Model)'],
  array['Business & Technology (BT)', 'Financial Accounting (FA)', 'Management Accounting (MA)', 'Corporate & Business Law (LW)', 'Performance Management (PM)', 'Taxation (TX)', 'Financial Reporting (FR)', 'Audit & Assurance (AA)', 'Financial Management (FM)', 'Strategic Business Leader (SBL)', 'Strategic Business Reporting (SBR)', 'Optional Papers (ATX / AAA / AFM)'],
  'Students after Class X, XI, or XII from Commerce, Science, or Arts streams.',
  '100% Placement Guarantee for ADGA ACCA graduates (typical starting packages ₹4.5L – ₹6L PA after 9 of 13 papers).',
  '[{"question":"What if I miss a class?","answer":"Recorded lectures and backup sessions are available."},{"question":"Is residential facility available?","answer":"Yes — we offer residential and day boarding facility at Dehradun."},{"question":"Will I get placement support?","answer":"Yes — 100% Placement Guarantee upon completion."}]'::jsonb
from public.course_categories where slug = 'acca'
on conflict (slug) do nothing;

insert into public.courses (
  name, slug, category_id, course_type, route_prefix, display_order, is_active,
  badge_color, tagline, short_description, full_description, image_url,
  cta_text, enquiry_button_text, seo_title, seo_description,
  duration, learning_mode, batch_start_text, study_cycle, fee_summary,
  benefits, features, delivery_modes, syllabus, eligibility, placement_info, faqs
)
select
  'GEMS (EVENING) - Global',
  'gems',
  id,
  'ACCA',
  '/courses',
  2,
  true,
  '#c2410c',
  'Live Online Evening Batch • Global',
  'Admissions open for GEMS online (Global) Evening Batch November 2026!',
  'GEMS is a specialized live online program for students joining ACCA after school (especially after X/XI and XII) who want to balance school or college studies with ACCA. Held 5 days a week for 2 hours (IST 5:00 PM – 7:00 PM), dedicating MWF to subject mastery and revision sessions/tests on remaining days. First four exams run over 4 months and other exams over 6 months (120+ hours).',
  '/assets/course-acca.jpeg',
  'Apply Now',
  'Book Free Demo',
  'GEMS ACCA Online Coaching (Evening Batch) | ADGA',
  'Specialized live online evening ACCA batch for school and college students across India and globally.',
  '4–6 Months per Paper (120+ hrs)',
  'Online Only (Evening Model)',
  'Admissions open for GEMS online (Global) Evening Batch November 2026!',
  'IST 5:00 PM – 7:00 PM (Mon–Fri)',
  'Enquire for Fee Structure & Scholarship Options',
  array['Ideal balance with school & college timings', 'Live interactive global classroom', '120+ hours of faculty guidance per paper', 'Recorded revision access anytime'],
  array['Fixed Evening Schedule (5–7 PM IST)', 'Regular Tests & Revision Sessions', 'Dedicated Doubt Resolution', 'Exam-Focused Study Material'],
  array['Live Online (Evening Model)'],
  array['Business & Technology (BT)', 'Financial Accounting (FA)', 'Management Accounting (MA)', 'Corporate & Business Law (LW)', 'Performance Management (PM)', 'Taxation (TX)', 'Financial Reporting (FR)', 'Audit & Assurance (AA)', 'Financial Management (FM)', 'Strategic Business Leader (SBL)', 'Strategic Business Reporting (SBR)', 'Optional Papers (ATX / AAA / AFM)'],
  'School & college students (after X, XI, XII) from any stream.',
  'Placement guarantee/assistance depending on the enrolled pathway.',
  '[{"question":"What if I miss a class?","answer":"Recorded lectures and backup sessions are available."},{"question":"Is it suitable for school/college students?","answer":"Yes — programs are designed to complement academic schedules and evening study plans."},{"question":"Will I get placement support?","answer":"Yes — placement support depends on the program you enrol in (Placement Guarantee/Assistance)."}]'::jsonb
from public.course_categories where slug = 'acca'
on conflict (slug) do nothing;

insert into public.courses (
  name, slug, category_id, course_type, route_prefix, display_order, is_active,
  badge_color, tagline, short_description, full_description, image_url,
  cta_text, enquiry_button_text, seo_title, seo_description,
  duration, learning_mode, batch_start_text, study_cycle, fee_summary,
  benefits, features, delivery_modes, syllabus, eligibility, placement_info, faqs
)
select
  'CHAMPION (MORNING) - Chandigarh',
  'champion',
  id,
  'ACCA',
  '/courses',
  3,
  true,
  '#c2410c',
  'Exam-Focused Morning Batch • Chandigarh',
  'Admissions open for ACCA Batch for Chandigarh - 18th November 2026',
  'Champion is an exam-focused program for students joining ACCA after XII and B.Com willing to focus full time on ACCA. Held Monday to Friday mornings with day boarding facility at Chandigarh. Each exam runs over 3 months with 80+ intensive hours, and students retain access to opted courses until cleared with one-time tuition fee.',
  '/assets/course-acca.jpeg',
  'Apply Now',
  'Book Free Demo',
  'CHAMPION ACCA Classes Chandigarh (Morning Batch) | ADGA',
  'Exam-focused ACCA morning coaching in Chandigarh with day boarding, hybrid access, and placement support.',
  '3 Months per Paper (80+ hrs)',
  'Offline + Online (Morning Model)',
  'Admissions open for ACCA Batch for Chandigarh - 18th November 2026',
  'Mon–Fri Morning • 3 Months / Paper',
  'Enquire for Fee Structure & Scholarship Options',
  array['Access until completion with one-time fee', 'Day boarding facility at Chandigarh campus', 'Exam-focused fast-track approach', 'Hybrid online + offline flexibility'],
  array['Monday to Friday Morning Hours', 'Mock Tests & Examiner Insights', 'LMS Recorded Backup Access', 'Direct Faculty Mentoring'],
  array['Offline (Chandigarh Campus)', 'Live Online (Morning Model)'],
  array['Business & Technology (BT)', 'Financial Accounting (FA)', 'Management Accounting (MA)', 'Corporate & Business Law (LW)', 'Performance Management (PM)', 'Taxation (TX)', 'Financial Reporting (FR)', 'Audit & Assurance (AA)', 'Financial Management (FM)', 'Strategic Business Leader (SBL)', 'Strategic Business Reporting (SBR)', 'Optional Papers (ATX / AAA / AFM)'],
  'Students after Class XII or B.Com pursuing ACCA full-time.',
  'Dedicated placement support with leading firms across India.',
  '[{"question":"What if I miss a class?","answer":"Recorded lectures and backup sessions are available."},{"question":"Is it suitable for college students?","answer":"Yes — Champion is made for students who want a focused, exam-first approach while balancing any ongoing studies."}]'::jsonb
from public.course_categories where slug = 'acca'
on conflict (slug) do nothing;

insert into public.courses (
  name, slug, category_id, course_type, route_prefix, display_order, is_active,
  badge_color, tagline, short_description, full_description, image_url,
  cta_text, enquiry_button_text, seo_title, seo_description,
  duration, learning_mode, batch_start_text, study_cycle, fee_summary,
  benefits, features, delivery_modes, syllabus, eligibility, placement_info, faqs
)
select
  'EXPLORER (WEEKEND & WEEKDAYS)',
  'explorer',
  id,
  'ACCA',
  '/courses',
  4,
  true,
  '#c2410c',
  'Paper-Wise Flexible Classes • Online & Chandigarh',
  'Weekdays and weekends paper-wise classes beginning at ADGA through Explorer batches from December 2026',
  'Explorer is a paper-wise offering for ACCA students who are already pursuing ACCA and wish to join targeted classes on weekends and weekdays. Conducted by subject specialists with 4 months access per opted paper, available across Knowledge (BT, MA, FA), Skills (PM, TX, FR, AA, FM), Professional Essential (SBL, SBR), and Optional (AFM, AAA, ATX) levels.',
  '/assets/course-explorer.jpeg',
  'Apply Now',
  'Book Free Demo',
  'EXPLORER ACCA Weekend Classes | Paper-wise Coaching | ADGA',
  'Flexible paper-wise ACCA weekday & weekend coaching with subject-matter specialists and 4 months LMS access.',
  '3 Months per Paper (4 Months Access)',
  'Online Model • Offline Model (Chandigarh)',
  'Batch starting from December 2026',
  'March / June / September / Dec cycles',
  'Enquire for Paper-Wise & Bundle Fees',
  array['Targeted paper-wise enrollment', 'Flexible weekday & weekend batches', 'Taught by subject-matter specialists', '4 months LMS access per paper'],
  array['Knowledge / Skills / Professional Bundles', 'Live + Recorded Flexibility', 'Exam Strategy & Past Paper Solving', 'Mentor Feedback & Doubt Sessions'],
  array['Online Model', 'Offline Model (Chandigarh)'],
  array['Knowledge: BT, MA, FA', 'Skills: PM, TX, FR, AA, FM', 'Professional Essential: SBL, SBR', 'Professional Optional: AFM, AAA, ATX'],
  'Existing ACCA students & working professionals seeking targeted paper-wise preparation.',
  'Career guidance & interview preparation support.',
  '[{"question":"Can I enroll in a single paper?","answer":"Yes — Explorer lets you choose individual papers or level bundles."},{"question":"How long do I have access?","answer":"You receive 4 months of course & LMS access per paper opted."}]'::jsonb
from public.course_categories where slug = 'acca'
on conflict (slug) do nothing;

insert into public.courses (
  name, slug, category_id, course_type, route_prefix, display_order, is_active,
  badge_color, tagline, short_description, full_description, image_url,
  cta_text, enquiry_button_text, seo_title, seo_description,
  duration, learning_mode, batch_start_text, study_cycle, fee_summary,
  benefits, features, delivery_modes, syllabus, schedule_rows, eligibility, placement_info, faqs
)
select
  'CA Foundation',
  'ca-foundation',
  id,
  'CA',
  '/courses',
  5,
  true,
  '#a16207',
  'April 2026 Online Batch',
  'CA Foundation – April 2026 Online Batch',
  'Comprehensive CA Foundation live online preparation covering Accounting, Business Laws, Quantitative Aptitude, and Economics. Structured 2-hour sessions designed for first-time CA Foundation students with strong conceptual clarity and practice.',
  '/assets/banner-1.webp',
  'View Details',
  'Enquire Now',
  'CA Foundation April 2026 Online Batch | ADGA',
  'Structured CA Foundation online coaching covering Accounting, Business Laws, Quantitative Aptitude, and Economics.',
  '2 Hours per Session',
  'Online',
  'April 2026 Online Batch',
  'MWF & TTS Structured Weekly Timetable',
  '₹25,000 (Indicative — Enquire for batch availability)',
  array['Strong conceptual foundation across all 4 papers', 'Structured MWF & TTS timetable', 'Dedicated practice & examples', 'Sunday self-study & revision plan'],
  array['Live Online Interactive Sessions', 'Concept + Practice Focus', 'Weekly Revision Guidance', 'Expert Faculty Support'],
  array['Online'],
  array['Accounting', 'Business Laws', 'Quantitative Aptitude', 'Economics'],
  '[{"days":"Monday, Wednesday and Friday (MWF)","time":"05:00 – 07:00 PM","subject":"Accounting","focus":"Concept + Practice"},{"days":"Monday, Wednesday and Friday (MWF)","time":"07:00 – 09:00 PM","subject":"Business Laws","focus":"Conceptual Clarity"},{"days":"Tuesday, Thursday and Saturday (TTS)","time":"05:00 – 07:00 PM","subject":"Quantitative Aptitude","focus":"Concept + Sums"},{"days":"Tuesday, Thursday and Saturday (TTS)","time":"07:00 – 09:00 PM","subject":"Economics","focus":"Concept + Examples"},{"days":"Sunday","time":"-","subject":"OFF","focus":"Self Study & Revision"}]'::jsonb,
  'First-time CA Foundation students after Class XII.',
  'Academic & career mentorship throughout your CA journey.',
  '[{"question":"What is the session duration?","answer":"Each live online session is 2 hours long."}]'::jsonb
from public.course_categories where slug = 'ca'
on conflict (slug) do nothing;

-- Seed Newsflash Items (matching original website announcements)
insert into public.newsflash (message, link_url, cta_label, category, priority, is_active) values
  ('Admissions open for GEMS online (Global) Evening Batch November 2026!', '/courses/gems', 'Learn more', 'Admissions', 1, true),
  ('Admissions open for ACCA Batch for Chandigarh - 18th November 2026', '/courses/champion', 'Learn more', 'Batch Update', 2, true),
  ('Weekdays and weekends paper-wise classes beginning at ADGA through Explorer batches from December 2026', '/courses/explorer', 'Learn more', 'New Batch', 3, true)
on conflict do nothing;

-- Seed Starter Published Article (referenced in original blogs metadata)
insert into public.articles (
  title, slug, short_description, content_html, featured_image_url, category_id,
  author_name, author_role, status, focus_keyword, secondary_keyword,
  seo_title, seo_description, published_at
)
select
  'ACCA vs CA: Which Qualification Opens More Global Doors in 2025?',
  'acca-vs-ca-global-doors-2025',
  'Compare ACCA vs CA on global recognition, duration, salary scope, and career pathways in 2025. Make the right choice for your international finance career.',
  '<h2>Global Recognition & Career Mobility</h2><p>Choosing between ACCA (Association of Chartered Certified Accountants) and CA (Chartered Accountancy) depends heavily on where you want your finance career to take you. ACCA is recognised in <strong>180+ countries</strong> with a strong emphasis on IFRS, ethics, and multinational business leadership.</p><h2>Duration & Exam Flexibility</h2><p>ACCA offers modular exam windows in March, June, September, and December, allowing students to attempt papers flexibly alongside college or work. Students joining after Class X/XII can plan a focused 3-year roadmap with structured mentorship.</p><h2>Salary Scope & Placement Pathways</h2><p>With leading multinational firms, Big 4 global delivery centres, and corporate finance teams actively hiring ACCA-qualified and partly-qualified talent in India, ADGA graduates typically begin with packages ranging from <strong>₹4.5L – ₹6L PA</strong> after completing 9 of 13 papers, progressing to <strong>₹6L – ₹20L+ PA</strong> as members.</p><blockquote><p>The best qualification is the one aligned with your global ambition, mentorship support, and practical IFRS readiness.</p></blockquote><h2>How to Decide</h2><ul><li>Choose <strong>ACCA</strong> if you aim for global mobility, Big 4 / MNC roles, IFRS expertise, and flexible exam cycles.</li><li>Choose <strong>CA</strong> if your primary focus is Indian statutory audit and domestic tax practice.</li><li>Consider pursuing <strong>both</strong> strategically with applicable exemptions.</li></ul>',
  '/assets/world-of-acca.png',
  id,
  'Amit Dharaniya',
  'Founder & Lead Mentor, ADGA',
  'published',
  'ACCA vs CA',
  'ACCA scope in India',
  'ACCA vs CA: Which Qualification Opens More Global Doors in 2025?',
  'Compare ACCA vs CA on global recognition, duration, salary scope, and career pathways in 2025. Make the right choice for your international finance career.',
  now()
from public.article_categories where slug = 'acca-guide'
on conflict (slug) do nothing;
