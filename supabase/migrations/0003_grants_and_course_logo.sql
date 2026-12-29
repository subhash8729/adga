-- =====================================================================
-- 0003: Explicit Role Grants, Course Logo Columns & Admin Profile Seed
-- Run this in Supabase SQL Editor to resolve 42501 permission denied
-- and enable customizable course logos/icons on the homepage grid.
-- =====================================================================

-- 1. Ensure schema & table privileges are granted (RLS still enforces row access!)
grant usage on schema public to anon, authenticated, service_role;

grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant all privileges on all functions in schema public to service_role;

grant select on all tables in schema public to anon;
grant insert on public.form_submissions to anon, authenticated;
grant insert on public.newsletter_subscribers to anon, authenticated;

grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- Future tables created in public will also inherit proper privileges
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;

-- 2. Simplify admin_profiles select policy to avoid RLS recursion
drop policy if exists "Admins can read own profile" on public.admin_profiles;
create policy "Admins can read own profile" on public.admin_profiles
  for select using (auth.uid() = id);

drop policy if exists "Only admins can manage admin_profiles" on public.admin_profiles;
create policy "Only admins can manage admin_profiles" on public.admin_profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- 3. Ensure existing Auth admin user is registered as active super_admin
insert into public.admin_profiles (id, email, full_name, role, is_active)
select id, email, coalesce(raw_user_meta_data->>'full_name', 'ADGA Admin'), 'super_admin', true
from auth.users
where lower(email) in ('admin@amitdharaniya.com', 'subhash8729@gmail.com')
on conflict (id) do update
  set role = 'super_admin',
      is_active = true;

-- 4. Add customizable course logo & preset icon columns
alter table public.courses
  add column if not exists icon_name text default 'star',
  add column if not exists logo_url text;

update public.courses set icon_name = 'medal' where slug = 'elite' and (icon_name is null or icon_name = 'star');
update public.courses set icon_name = 'gem' where slug = 'gems' and (icon_name is null or icon_name = 'star');
update public.courses set icon_name = 'trophy' where slug = 'champion' and (icon_name is null or icon_name = 'star');
update public.courses set icon_name = 'star' where slug = 'explorer' and icon_name is null;
update public.courses set icon_name = 'star' where slug = 'ca-foundation' and icon_name is null;

-- Reload PostgREST schema cache so API immediately sees new columns & grants
notify pgrst, 'reload schema';
