-- Initial schema for The Startup Lens.
-- This is the source-of-truth DB shape matching frontend/docs/BACKEND_DATA_MODELS.md.
-- We use gen_random_uuid() for IDs so the app can also insert explicit UUIDs when needed.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'stage') THEN
    CREATE TYPE stage AS ENUM ('Idea', 'MVP', 'Launched');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'category') THEN
    CREATE TYPE category AS ENUM ('AI', 'Fintech', 'Health', 'Agriculture', 'Climate', 'EdTech', 'E-Commerce');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'story_category') THEN
    CREATE TYPE story_category AS ENUM ('founder', 'startup', 'ecosystem', 'insight');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'journey_type') THEN
    CREATE TYPE journey_type AS ENUM ('milestone', 'update', 'launch');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'looking_for_tag') THEN
    CREATE TYPE looking_for_tag AS ENUM ('Co-founder', 'Feedback', 'Beta Testers', 'Technical Collaborator', 'Early Users', 'Design Partner');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'auth_provider') THEN
    CREATE TYPE auth_provider AS ENUM ('email', 'google');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE user_role AS ENUM ('builder', 'admin');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'startup_status') THEN
    CREATE TYPE startup_status AS ENUM ('pending', 'published');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'connection_status') THEN
    CREATE TYPE connection_status AS ENUM ('pending', 'accepted', 'declined');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'event_type') THEN
    CREATE TYPE event_type AS ENUM ('In-Person', 'Virtual');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'event_category') THEN
    CREATE TYPE event_category AS ENUM ('Demo Day', 'Workshop', 'Hackathon', 'Summit', 'Meetup', 'Live Showcase');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'submission_type') THEN
    CREATE TYPE submission_type AS ENUM ('startup', 'story');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'submission_status') THEN
    CREATE TYPE submission_status AS ENUM ('pending', 'reviewed', 'approved');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  password_hash text,
  display_name text NOT NULL,
  provider auth_provider NOT NULL,
  role user_role NOT NULL DEFAULT 'builder',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_email_unique UNIQUE (email)
);

CREATE TABLE IF NOT EXISTS builders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  username text NOT NULL,
  display_name text NOT NULL,
  role text NOT NULL,
  bio text NOT NULL,
  country text NOT NULL,
  city text,
  avatar_url text NOT NULL,
  skills text[] NOT NULL DEFAULT '{}',
  looking_for looking_for_tag[] NOT NULL DEFAULT '{}',
  startup_name text NOT NULL,
  startup_ids uuid[] NOT NULL DEFAULT '{}',
  stage stage NOT NULL,
  featured boolean NOT NULL DEFAULT false,
  badges text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT builders_user_id_unique UNIQUE (user_id),
  CONSTRAINT builders_username_unique UNIQUE (username)
);

CREATE TABLE IF NOT EXISTS startups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  founder_uid uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  name text NOT NULL,
  slug text NOT NULL,
  tagline text NOT NULL,
  description text NOT NULL,
  problem text NOT NULL,
  solution text NOT NULL,
  category category NOT NULL,
  stage stage NOT NULL,
  country text NOT NULL,
  city text,
  founder_ids uuid[] NOT NULL DEFAULT '{}',
  -- Embedded founder summaries kept as jsonb to match the frontend contract exactly.
  founders jsonb NOT NULL DEFAULT '[]'::jsonb,
  logo_url text,
  cover_image_url text,
  metrics jsonb,
  needs_right_now text[] NOT NULL DEFAULT '{}',
  spotify_episode_url text,
  audio_url text,
  cheers_count integer NOT NULL DEFAULT 0,
  featured boolean NOT NULL DEFAULT false,
  status startup_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT startups_slug_unique UNIQUE (slug),
  CONSTRAINT startups_cheers_count_non_negative CHECK (cheers_count >= 0)
);

CREATE TABLE IF NOT EXISTS journey_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  builder_id uuid NOT NULL REFERENCES builders(id) ON DELETE CASCADE,
  startup_id uuid REFERENCES startups(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text NOT NULL,
  type journey_type NOT NULL,
  date text NOT NULL,
  media_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_uid uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  from_name text NOT NULL,
  to_username text NOT NULL,
  to_name text NOT NULL,
  message text NOT NULL,
  status connection_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  cover_image_url text NOT NULL,
  youtube_video_id text,
  author jsonb NOT NULL,
  category story_category NOT NULL,
  reading_time integer NOT NULL,
  featured boolean NOT NULL DEFAULT false,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT stories_slug_unique UNIQUE (slug),
  CONSTRAINT stories_reading_time_positive CHECK (reading_time > 0)
);

CREATE TABLE IF NOT EXISTS founder_drops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL,
  quote text NOT NULL,
  founder_name text NOT NULL,
  founder_role text NOT NULL,
  startup_name text NOT NULL,
  avatar_url text NOT NULL,
  video_thumbnail_url text NOT NULL,
  video_url text,
  duration text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT founder_drops_slug_unique UNIQUE (slug)
);

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  date text NOT NULL,
  time text NOT NULL,
  location text NOT NULL,
  country text NOT NULL,
  type event_type NOT NULL,
  category event_category NOT NULL,
  description text NOT NULL,
  flyer_url text NOT NULL,
  registration_url text NOT NULL,
  registration_platform text NOT NULL,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type submission_type NOT NULL,
  title text NOT NULL,
  submitter_name text NOT NULL,
  contact_email text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  status submission_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  source text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT newsletter_subscribers_email_unique UNIQUE (email)
);

-- Lookup indexes for the public read paths the frontend uses most.
CREATE INDEX IF NOT EXISTS builders_username_idx ON builders (username);
CREATE INDEX IF NOT EXISTS startups_slug_idx ON startups (slug);
CREATE INDEX IF NOT EXISTS startups_status_idx ON startups (status);
CREATE INDEX IF NOT EXISTS stories_slug_idx ON stories (slug);
CREATE INDEX IF NOT EXISTS stories_published_idx ON stories (published);
CREATE INDEX IF NOT EXISTS founder_drops_slug_idx ON founder_drops (slug);
CREATE INDEX IF NOT EXISTS journey_entries_builder_id_idx ON journey_entries (builder_id);
CREATE INDEX IF NOT EXISTS connections_to_username_idx ON connections (to_username);
