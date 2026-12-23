create table if not exists vendor_requests (
  id bigserial primary key,
  request_type text not null,
  business_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  vendor_id text,
  city text,
  category text,
  website text,
  message text not null,
  consent boolean not null,
  created_at timestamptz not null default now()
);

create index if not exists vendor_requests_email_created_idx
  on vendor_requests (email, created_at);

create table if not exists newsletter_signups (
  id bigserial primary key,
  email text not null unique,
  language_pref text,
  consent boolean not null,
  created_at timestamptz not null default now()
);
