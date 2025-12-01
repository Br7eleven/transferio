-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Files table
create table public.files (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id),
  filename text not null,
  path text not null,
  size bigint not null,
  type text not null,
  safe_description text,
  expiry timestamptz not null,
  status text default 'active' check (status in ('active', 'expired', 'deleted', 'flagged')),
  downloads int default 0,
  created_at timestamptz default now(),
  ip text
);

-- Enable RLS
alter table public.files enable row level security;

-- Policies for files
create policy "Public files are viewable by everyone"
  on public.files for select
  using (status = 'active' and expiry > now());

create policy "Users can upload their own files"
  on public.files for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own files"
  on public.files for update
  using (auth.uid() = user_id);

-- Plans table
create table public.plans (
  user_id uuid references auth.users(id) primary key,
  plan text not null default 'free',
  expiry timestamptz,
  limits jsonb
);

alter table public.plans enable row level security;

create policy "Users can view their own plan"
  on public.plans for select
  using (auth.uid() = user_id);

-- Downloads table
create table public.downloads (
  id uuid primary key default uuid_generate_v4(),
  file_id uuid references public.files(id),
  timestamp timestamptz default now(),
  ip text
);

alter table public.downloads enable row level security;

-- Flags table
create table public.flags (
  id uuid primary key default uuid_generate_v4(),
  file_id uuid references public.files(id),
  reason text,
  created_at timestamptz default now()
);

alter table public.flags enable row level security;

-- Storage bucket setup (to be run in Storage section, but documented here)
-- Bucket: 'files'
-- Policy: Public Read, Authenticated Upload
