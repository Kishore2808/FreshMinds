create extension if not exists pgcrypto;

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  role text not null check (role in ('student', 'recruiter', 'teacher')),
  note text not null default '',
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  recruiter_name text not null,
  company_name text not null,
  title text not null,
  category text not null default 'General',
  type text not null default 'Part-time project',
  mode text not null default 'Remote' check (mode in ('Remote', 'Hybrid', 'On-site')),
  location text not null default 'Remote',
  summary text not null,
  budget_min integer not null default 0 check (budget_min >= 0),
  budget_max integer not null default 0 check (budget_max >= 0),
  expected_hours text not null default 'Flexible',
  required_skills text[] not null default '{}'::text[],
  student_only boolean not null default true,
  contact_email text not null,
  approval_status text not null default 'pending' check (approval_status in ('approved', 'pending', 'rejected')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.teaching_offers (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  college_name text not null,
  title text not null,
  topic text not null default 'General',
  format text not null default 'Group' check (format in ('Group', '1:1', 'Cohort')),
  price_inr integer not null default 0 check (price_inr >= 0),
  session_length text not null default '60 mins',
  summary text not null,
  skill_tags text[] not null default '{}'::text[],
  contact_email text not null,
  featured boolean not null default false,
  approval_status text not null default 'pending' check (approval_status in ('approved', 'pending', 'rejected')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.student_profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  college_name text not null,
  graduation_year integer not null check (graduation_year >= 2024),
  city text not null default '',
  headline text not null,
  bio text not null,
  skills text[] not null default '{}'::text[],
  teaching_topics text[] not null default '{}'::text[],
  hourly_rate integer not null default 0 check (hourly_rate >= 0),
  availability text not null default 'Flexible',
  portfolio_url text not null default '',
  linkedin_url text not null default '',
  contact_email text not null,
  verified_student boolean not null default false,
  approval_status text not null default 'pending' check (approval_status in ('approved', 'pending', 'rejected')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_post_id uuid not null references public.job_posts(id) on delete cascade,
  student_name text not null,
  college_name text not null,
  email text not null,
  phone text not null default '',
  pitch text not null,
  portfolio_url text not null default '',
  availability_hours integer not null default 0 check (availability_hours >= 0),
  status text not null default 'new' check (status in ('new', 'reviewed', 'shortlisted', 'rejected')),
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.waitlist_signups enable row level security;
alter table public.job_posts enable row level security;
alter table public.teaching_offers enable row level security;
alter table public.student_profiles enable row level security;
alter table public.applications enable row level security;

create policy "public can insert waitlist signups"
  on public.waitlist_signups
  for insert
  to anon, authenticated
  with check (true);

create policy "public can read approved jobs"
  on public.job_posts
  for select
  to anon, authenticated
  using (approval_status = 'approved');

create policy "public can submit jobs"
  on public.job_posts
  for insert
  to anon, authenticated
  with check (student_only = true);

create policy "public can read approved teaching offers"
  on public.teaching_offers
  for select
  to anon, authenticated
  using (approval_status = 'approved');

create policy "public can submit teaching offers"
  on public.teaching_offers
  for insert
  to anon, authenticated
  with check (true);

create policy "public can read approved student profiles"
  on public.student_profiles
  for select
  to anon, authenticated
  using (approval_status = 'approved');

create policy "public can submit student profiles"
  on public.student_profiles
  for insert
  to anon, authenticated
  with check (true);

create policy "public can submit applications"
  on public.applications
  for insert
  to anon, authenticated
  with check (true);

