-- MWALIMU PRO: schema ya mwanzo. Tekeleza kwenye Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  school_name text not null default '',
  role text not null default 'teacher' check (role in ('teacher','super_admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.teacher_documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  document_type text not null check (document_type in ('andalio','azimio','ratiba','nukuu','mtihani','mpango_wiki','elimu_jumuishi','taarifa_maendeleo')),
  title text not null,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.teacher_documents enable row level security;

create policy "profile owner reads own profile"
on public.profiles for select to authenticated using (auth.uid() = id);

create policy "profile owner inserts own profile"
on public.profiles for insert to authenticated with check (auth.uid() = id and role = 'teacher');

create policy "profile owner updates own non-role fields"
on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id and role = 'teacher');

create policy "teachers manage own documents"
on public.teacher_documents for all to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

-- Muhimu: Super Admin wa kwanza aundwe/kuteuliwa kwa utaratibu salama wa upande wa seva.
-- Usibadilishe role kuwa super_admin kupitia browser au SQL inayopatikana kwa walimu.
