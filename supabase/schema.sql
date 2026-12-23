-- EN APP — Supabase Cloud Sync Schema
--
-- How to apply:
-- 1. Open your Supabase project dashboard -> SQL Editor -> New query.
-- 2. Paste the entire contents of this file and click "Run".
-- 3. Make sure Email/Password authentication is enabled under
--    Authentication -> Providers -> Email.
--
-- Security note:
-- Only learner progress (BackupData) is stored in `data`.
-- The Claude API key stays strictly on-device and is never uploaded.

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

drop policy if exists "Users can read own progress" on public.user_progress;
create policy "Users can read own progress"
  on public.user_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.user_progress;
create policy "Users can insert own progress"
  on public.user_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.user_progress;
create policy "Users can update own progress"
  on public.user_progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own progress" on public.user_progress;
create policy "Users can delete own progress"
  on public.user_progress
  for delete
  to authenticated
  using (auth.uid() = user_id);
