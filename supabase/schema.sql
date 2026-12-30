-- Run this in the Supabase SQL Editor for the portfolio project.
-- The service-role key is used only by server-side Next.js routes. Never expose it
-- through NEXT_PUBLIC_* variables or client-side code.

create table if not exists public.portfolio_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  email text not null default '',
  phone text not null default '',
  service text not null default '',
  message text not null default '',
  locale text not null default 'en' check (locale in ('en', 'ar')),
  source text not null default 'website',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'qualified', 'closed', 'archived')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists portfolio_leads_created_at_idx
  on public.portfolio_leads (created_at desc);
create index if not exists portfolio_leads_status_idx
  on public.portfolio_leads (status, created_at desc);

create table if not exists public.portfolio_events (
  id bigint generated always as identity primary key,
  session_id uuid not null,
  event_type text not null check (event_type in ('page_view', 'project_open', 'contact_click', 'chat_open')),
  path text not null,
  locale text not null default 'en' check (locale in ('en', 'ar')),
  created_at timestamptz not null default now()
);

create index if not exists portfolio_events_created_at_idx
  on public.portfolio_events (created_at desc);
create index if not exists portfolio_events_type_created_idx
  on public.portfolio_events (event_type, created_at desc);

alter table public.portfolio_leads enable row level security;
alter table public.portfolio_events enable row level security;

-- No browser/anon access. Only authenticated server routes using the service role
-- may read or write these tables. The service-role key must remain server-side.
revoke all on table public.portfolio_leads from anon, authenticated;
revoke all on table public.portfolio_events from anon, authenticated;
grant all on table public.portfolio_leads to service_role;
grant all on table public.portfolio_events to service_role;
grant usage, select on sequence public.portfolio_events_id_seq to service_role;
