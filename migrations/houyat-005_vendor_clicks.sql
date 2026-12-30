create table if not exists vendor_clicks (
  id bigserial primary key,
  clicked_at timestamptz not null default now(),
  vendor_slug text not null,
  source_page text,
  destination text not null,
  visitor_id text not null
);

create index if not exists vendor_clicks_vendor_clicked_idx
  on vendor_clicks (vendor_slug, clicked_at desc);

create index if not exists vendor_clicks_visitor_clicked_idx
  on vendor_clicks (visitor_id, clicked_at desc);
