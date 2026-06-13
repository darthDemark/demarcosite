-- ─────────────────────────────────────────────────────────────
-- Dangerous Ink — PostgreSQL schema (Supabase)
-- Run in the Supabase SQL editor. The app works without this
-- (mock-data fallback), so deployment is never blocked on the DB.
-- ─────────────────────────────────────────────────────────────

create extension if not exists "pgcrypto";

-- Email capture (entry gate) -------------------------------------------------
create table if not exists email_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Projects (albums / EPs / singles) ------------------------------------------
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  type text not null default 'album' check (type in ('album','ep','single','mixtape')),
  description text not null default '',
  credits text not null default '',
  artwork_url text not null default '',
  release_date date not null default now(),
  is_latest boolean not null default false,
  plays integer not null default 0,
  created_at timestamptz not null default now()
);

-- Tracks ---------------------------------------------------------------------
create table if not exists tracks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  title text not null,
  track_number integer not null default 1,
  duration_seconds integer not null default 0,
  audio_url text not null default '',
  artwork_url text not null default '',
  plays integer not null default 0,
  created_at timestamptz not null default now()
);

-- Videos ---------------------------------------------------------------------
create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'music-video',
  thumbnail_url text not null default '',
  video_url text not null default '',
  views integer not null default 0,
  likes integer not null default 0,
  published_at timestamptz not null default now()
);

-- Photos ---------------------------------------------------------------------
create table if not exists photos (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  category text not null default 'studio',
  image_url text not null default '',
  width integer not null default 1200,
  height integer not null default 800,
  views integer not null default 0,
  likes integer not null default 0,
  published_at timestamptz not null default now()
);

-- Comments -------------------------------------------------------------------
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('album','track','video','photo')),
  target_id text not null,
  author_name text not null default 'Anonymous',
  body text not null,
  created_at timestamptz not null default now()
);

-- Likes ----------------------------------------------------------------------
create table if not exists likes (
  id uuid primary key default gen_random_uuid(),
  target_type text not null,
  target_id text not null,
  created_at timestamptz not null default now()
);

-- Donations ------------------------------------------------------------------
create table if not exists donations (
  id uuid primary key default gen_random_uuid(),
  amount_cents integer not null,
  currency text not null default 'usd',
  supporter_name text,
  message text,
  status text not null default 'succeeded' check (status in ('pending','succeeded','failed')),
  stripe_session_id text,
  created_at timestamptz not null default now()
);

-- Analytics events -----------------------------------------------------------
create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  target_id text,
  metadata jsonb,
  created_at timestamptz not null default now()
);

-- Livestreams ----------------------------------------------------------------
create table if not exists livestreams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  status text not null default 'scheduled' check (status in ('scheduled','live','ended')),
  scheduled_for timestamptz not null default now(),
  stream_url text,
  created_at timestamptz not null default now()
);

-- Helpful indexes ------------------------------------------------------------
create index if not exists idx_tracks_project on tracks(project_id);
create index if not exists idx_comments_target on comments(target_type, target_id);
create index if not exists idx_likes_target on likes(target_type, target_id);
create index if not exists idx_analytics_type on analytics_events(event_type);
create index if not exists idx_analytics_created on analytics_events(created_at);

-- Row Level Security ---------------------------------------------------------
-- Enable RLS and allow public read on content tables; writes go through the
-- service-role key (server-side API routes), which bypasses RLS.
alter table projects enable row level security;
alter table tracks enable row level security;
alter table videos enable row level security;
alter table photos enable row level security;
alter table comments enable row level security;
alter table likes enable row level security;
alter table livestreams enable row level security;
alter table analytics_events enable row level security;
alter table donations enable row level security;
alter table email_subscribers enable row level security;

do $$
begin
  -- public read for browse-able content
  if not exists (select 1 from pg_policies where policyname = 'public_read_projects') then
    create policy public_read_projects on projects for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'public_read_tracks') then
    create policy public_read_tracks on tracks for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'public_read_videos') then
    create policy public_read_videos on videos for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'public_read_photos') then
    create policy public_read_photos on photos for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'public_read_comments') then
    create policy public_read_comments on comments for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'public_read_livestreams') then
    create policy public_read_livestreams on livestreams for select using (true);
  end if;
end $$;
