alter table quote_requests add column if not exists inquired_at timestamptz;
alter table quote_requests add column if not exists attributed_vendor text;
alter table quote_requests add column if not exists visitor_id text;
alter table quote_requests add column if not exists vendor_names text;

create index if not exists quote_requests_intro_code_idx
  on quote_requests (intro_code, created_at);
