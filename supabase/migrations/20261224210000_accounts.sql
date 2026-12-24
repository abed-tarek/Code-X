-- What the app remembers about each signed-in student. Supabase Auth keeps the
-- account itself (email, password, name) in auth.users.

create table public.student_profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  career text check (char_length(career) <= 40),
  answers jsonb check (pg_column_size(answers) <= 4096)
);

create table public.lesson_records (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_id text not null check (char_length(lesson_id) <= 80),
  completed_at timestamptz not null,
  correct smallint not null check (correct >= 0),
  questions smallint not null check (questions >= correct),
  primary key (user_id, lesson_id)
);

-- The key inside the web app is public, so these rules are what protects the
-- data: a student can only ever reach their own rows.
alter table public.student_profiles enable row level security;
alter table public.lesson_records enable row level security;

revoke all on public.student_profiles, public.lesson_records from anon, authenticated;
grant select, insert, update on public.student_profiles, public.lesson_records to authenticated;

create policy "Students read their own profile" on public.student_profiles
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Students create their own profile" on public.student_profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Students change their own profile" on public.student_profiles
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "Students read their own lessons" on public.lesson_records
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Students add their own lessons" on public.lesson_records
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Students change their own lessons" on public.lesson_records
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
