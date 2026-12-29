-- Little Memories — initial schema (TDD section 3.2 + 3.3)
create extension if not exists pgcrypto;

create table birthday_pages (
  id uuid primary key default gen_random_uuid(),
  recipient_name text not null check (char_length(recipient_name) between 1 and 80),
  birthday_date date not null,
  opening_message text check (char_length(opening_message) <= 1000),
  public_slug text not null unique,
  host_token_hash text not null unique,
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);

create table page_access (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references birthday_pages(id) on delete cascade,
  token_hash text not null unique,
  type text not null check (type in ('public','contribution','management')),
  created_at timestamptz not null default now()
);

create table gifts (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references birthday_pages(id) on delete cascade,
  type text not null check (type in ('letter','music','photo')),
  sender_name text not null check (char_length(sender_name) between 1 and 80),
  content text check (char_length(content) <= 5000),
  music_url text,
  visibility text not null default 'visible' check (visibility in ('visible','hidden')),
  created_at timestamptz not null default now(),
  check (
    (type = 'letter' and content is not null) or
    (type = 'music'  and music_url is not null) or
    (type = 'photo')
  )
);

create table gift_photos (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references gifts(id) on delete cascade,
  storage_path text not null,
  caption text check (char_length(caption) <= 500)
);

create table gift_replies (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references gifts(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table gift_events (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references gifts(id) on delete cascade,
  event_type text not null check (event_type in ('created','hidden','shown','deleted','replied')),
  created_at timestamptz not null default now()
);

create index idx_pages_public_slug on birthday_pages(public_slug);
create index idx_pages_host_token on birthday_pages(host_token_hash);
create index idx_access_token on page_access(token_hash);
create index idx_access_page on page_access(page_id);
create index idx_gifts_page_visibility on gifts(page_id, visibility);
create index idx_photos_gift on gift_photos(gift_id);
create index idx_replies_gift on gift_replies(gift_id);
create index idx_events_gift_created on gift_events(gift_id, created_at);

alter table birthday_pages enable row level security;
alter table page_access enable row level security;
alter table gifts enable row level security;
alter table gift_photos enable row level security;
alter table gift_replies enable row level security;
alter table gift_events enable row level security;

create policy "anon read public page" on birthday_pages
  for select to anon using (true);

create policy "anon read visible gifts" on gifts
  for select to anon using (visibility = 'visible');

create policy "anon read photos of visible gifts" on gift_photos
  for select to anon using (
    exists (select 1 from gifts g where g.id = gift_id and g.visibility = 'visible')
  );

create policy "anon read replies of visible gifts" on gift_replies
  for select to anon using (
    exists (select 1 from gifts g where g.id = gift_id and g.visibility = 'visible')
  );
