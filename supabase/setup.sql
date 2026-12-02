-- ============================================================
--  Portfolio admin — one-time Supabase setup
--  Supabase dashboard → SQL Editor → New query → paste ALL of this → Run.
--  Safe to run again (it skips what already exists).
--
--  Only the email below can change content or upload images.
--  Everyone else (website visitors) can only READ.
--  If you log in to /admin with a different email, change it here
--  (every place it appears — use Find & Replace) and run the script again.
-- ============================================================

-- 1) Table that stores all website content (one row, id = 'main')
create table if not exists public.site_content (
  id         text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- Table access for the website. The policies below still decide who can do what.
grant usage on schema public to anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content for select
  using (true);

drop policy if exists "Admin can add site content" on public.site_content;
create policy "Admin can add site content"
  on public.site_content for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'jorizzels@gmail.com');

drop policy if exists "Admin can update site content" on public.site_content;
create policy "Admin can update site content"
  on public.site_content for update to authenticated
  using ((auth.jwt() ->> 'email') = 'jorizzels@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'jorizzels@gmail.com');

-- 2) Public storage bucket for photos, certificates and screenshots (max 10 MB per file)
insert into storage.buckets (id, name, public, file_size_limit)
values ('portfolio', 'portfolio', true, 10485760)
on conflict (id) do update set public = true, file_size_limit = 10485760;

drop policy if exists "Admin can upload portfolio files" on storage.objects;
create policy "Admin can upload portfolio files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'jorizzels@gmail.com');

drop policy if exists "Admin can delete portfolio files" on storage.objects;
create policy "Admin can delete portfolio files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'jorizzels@gmail.com');
