create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  event_date date not null,
  event_type text not null,
  guest_count integer not null,
  package_interest text not null,
  bilingual boolean not null default false,
  venue text,
  notes text,
  estimate_low integer not null,
  estimate_high integer not null,
  estimate_label text not null
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_event_date_idx on inquiries (event_date);
