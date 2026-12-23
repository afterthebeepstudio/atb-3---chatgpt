create table if not exists couple_leads (
  id bigserial primary key,
  name text not null,
  email text not null unique,
  wedding_when text not null,
  guest_count integer not null,
  gta_area text not null,
  consent boolean not null,
  session_token text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists couple_leads_session_idx
  on couple_leads (session_token);

create table if not exists quote_requests (
  id bigserial primary key,
  couple_lead_id bigint not null references couple_leads(id),
  vendor_ids text not null,
  wedding_when text not null,
  guest_count integer not null,
  gta_area text not null,
  budget_low integer,
  budget_high integer,
  created_at timestamptz not null default now()
);

create index if not exists quote_requests_lead_created_idx
  on quote_requests (couple_lead_id, created_at);

alter table vendor_requests add column if not exists preferred_tier text;
