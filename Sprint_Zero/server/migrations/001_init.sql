-- CareerQuest schema. Safe to run more than once.
create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  company text not null,
  role text not null,
  job_link text,
  stage text not null default 'applied'
    check (stage in ('wishlist', 'applied', 'screening', 'interview', 'offer', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists applications_user_created_idx
  on public.applications (user_id, created_at desc);

-- Row-level security: a user can only see, add and update their own rows.
alter table public.applications enable row level security;

drop policy if exists "applications_select_own" on public.applications;
create policy "applications_select_own" on public.applications
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "applications_insert_own" on public.applications;
create policy "applications_insert_own" on public.applications
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "applications_update_own" on public.applications;
create policy "applications_update_own" on public.applications
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update on public.applications to authenticated;
grant all on public.applications to service_role;

-- Tell the Supabase REST layer to pick up the new table.
notify pgrst, 'reload schema';
