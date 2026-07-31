-- Launch schema for AI Content and Affiliate Platform
-- Apply via Supabase SQL editor or CLI. Service role only for writes from server.

create extension if not exists "pgcrypto";

create table if not exists affiliate_programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  network text not null check (network in ('partnerstack', 'impact', 'direct', 'other')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'paused', 'rejected')),
  terms_reviewed_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists affiliate_links (
  id uuid primary key default gen_random_uuid(),
  link_key text not null unique,
  program_id uuid not null references affiliate_programs(id),
  tool_slug text,
  destination_url text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint affiliate_links_https check (destination_url like 'https://%')
);

create table if not exists outbound_click_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  affiliate_link_id uuid references affiliate_links(id),
  link_key text not null,
  content_id text,
  tool_id text,
  page_type text,
  placement_id text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  anonymous_session_id text,
  destination_url text not null
);

create table if not exists newsletter_leads (
  id uuid primary key default gen_random_uuid(),
  email_hash text not null,
  source text,
  lead_magnet text,
  beehiiv_status text,
  created_at timestamptz not null default now(),
  unique (email_hash)
);

create table if not exists content_freshness (
  id uuid primary key default gen_random_uuid(),
  content_id text not null unique,
  content_type text not null,
  last_reviewed_at timestamptz,
  next_review_at timestamptz,
  evidence_basis text,
  status text not null default 'ok' check (status in ('ok', 'due', 'overdue', 'needs_update')),
  updated_at timestamptz not null default now()
);

create table if not exists sponsor_placements (
  id uuid primary key default gen_random_uuid(),
  content_id text not null,
  label text not null default 'Sponsored',
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  actor text,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb
);

create table if not exists integration_sync_jobs (
  id uuid primary key default gen_random_uuid(),
  job_type text not null,
  status text not null default 'queued',
  payload jsonb not null default '{}'::jsonb,
  error text,
  created_at timestamptz not null default now(),
  finished_at timestamptz
);

create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  payload jsonb not null default '{}'::jsonb,
  anonymous_session_id text
);

alter table affiliate_programs enable row level security;
alter table affiliate_links enable row level security;
alter table outbound_click_events enable row level security;
alter table newsletter_leads enable row level security;
alter table content_freshness enable row level security;
alter table sponsor_placements enable row level security;
alter table audit_logs enable row level security;
alter table integration_sync_jobs enable row level security;
alter table analytics_events enable row level security;

-- No broad anon write policies. Server uses service role.
