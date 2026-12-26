import type { Category } from "../../shared/model/Category.js";
import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";
import type { Stage } from "../../shared/model/Stage.js";
import type { StartupFounder } from "./StartupFounder.js";
import type { StartupMetrics } from "./StartupMetrics.js";

export const STARTUP_STATUSES = ["pending", "published"] as const;
export type StartupStatus = (typeof STARTUP_STATUSES)[number];

export type Startup = {
  id: Uuid;
  founderUid: Uuid;
  name: string;
  // URL-safe slug used by /startups/[slug].
  slug: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  category: Category;
  stage: Stage;
  country: string;
  city?: string;
  founderIds: Uuid[];
  founders: StartupFounder[];
  logoUrl?: string;
  coverImageUrl?: string;
  metrics?: StartupMetrics;
  needsRightNow?: string[];
  spotifyEpisodeUrl?: string;
  audioUrl?: string;
  cheersCount: number;
  featured: boolean;
  status: StartupStatus;
  websiteUrl?: string;
  sourceUrl?: string;
  createdAt: IsoDateTimeString;
  updatedAt: IsoDateTimeString;
};
