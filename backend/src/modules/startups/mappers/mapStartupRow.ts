import type { Category } from "../../shared/model/Category.js";
import type { Stage } from "../../shared/model/Stage.js";
import type { Startup } from "../model/Startup.js";
import type { StartupFounder } from "../model/StartupFounder.js";
import type { StartupMetrics } from "../model/StartupMetrics.js";
import type { StartupStatus } from "../model/Startup.js";

export type StartupRow = {
  id: string;
  founder_uid: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  category: Category;
  stage: Stage;
  country: string;
  city: string | null;
  founder_ids: string[];
  founders: StartupFounder[];
  logo_url: string | null;
  cover_image_url: string | null;
  metrics: StartupMetrics | null;
  needs_right_now: string[];
  spotify_episode_url: string | null;
  audio_url: string | null;
  cheers_count: number;
  featured: boolean;
  status: StartupStatus;
  website_url?: string | null;
  source_url?: string | null;
  created_at: Date;
  updated_at: Date;
};

export const mapStartupRow = (row: StartupRow): Startup => {
  return {
    id: row.id,
    founderUid: row.founder_uid,
    name: row.name,
    slug: row.slug,
    tagline: row.tagline,
    description: row.description,
    problem: row.problem,
    solution: row.solution,
    category: row.category,
    stage: row.stage,
    country: row.country,
    ...(row.city ? { city: row.city } : {}),
    founderIds: row.founder_ids ?? [],
    founders: row.founders ?? [],
    ...(row.logo_url ? { logoUrl: row.logo_url } : {}),
    ...(row.cover_image_url ? { coverImageUrl: row.cover_image_url } : {}),
    ...(row.metrics ? { metrics: row.metrics } : {}),
    needsRightNow: row.needs_right_now ?? [],
    ...(row.spotify_episode_url ? { spotifyEpisodeUrl: row.spotify_episode_url } : {}),
    ...(row.audio_url ? { audioUrl: row.audio_url } : {}),
    cheersCount: row.cheers_count,
    featured: row.featured,
    status: row.status,
    ...(row.website_url ? { websiteUrl: row.website_url } : {}),
    ...(row.source_url ? { sourceUrl: row.source_url } : {}),
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
};
