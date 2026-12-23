alter table couple_leads add column if not exists intro_code text;

create unique index if not exists couple_leads_intro_code_idx
  on couple_leads (intro_code);

alter table quote_requests add column if not exists intro_code text;

create table if not exists booking_reports (
  id bigserial primary key,
  couple_lead_id bigint not null references couple_leads(id),
  intro_code text not null,
  vendor_id text not null,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists booking_reports_code_idx
  on booking_reports (intro_code, created_at);
