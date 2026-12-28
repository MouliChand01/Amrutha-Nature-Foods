-- Contact enquiries submitted from /contact
-- Visitors can insert via server function / service role, never read publicly.

create extension if not exists pgcrypto;

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 7 and 30),
  email text,
  product text,
  message text not null check (char_length(trim(message)) between 5 and 2000),
  source_path text not null default '/contact',
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

-- Deny direct public SELECT/UPDATE/DELETE access.
revoke all on public.contact_submissions from anon, authenticated;

comment on table public.contact_submissions is
  'Customer enquiries for Amrutha Nature Foods. Written only by server-side handler; never readable by visitors.';
