import type pg from "pg";
import { mapStartupRow, type StartupRow } from "../../mappers/mapStartupRow.js";
import { STARTUP_COLUMNS } from "../startupColumns.js";
import type { Category } from "../../../shared/model/Category.js";
import type { Stage } from "../../../shared/model/Stage.js";
import type { Startup } from "../../model/Startup.js";
import type { StartupMetrics } from "../../model/StartupMetrics.js";
import type { StartupStatus } from "../../model/Startup.js";

export type UpdateStartupRowInput = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  category: Category;
  stage: Stage;
  country: string;
  city?: string;
  logoUrl?: string;
  coverImageUrl?: string;
  metrics?: StartupMetrics;
  needsRightNow: string[];
  spotifyEpisodeUrl?: string;
  audioUrl?: string;
  status?: StartupStatus;
};

export const updateStartup = async (
  pool: pg.Pool,
  input: UpdateStartupRowInput,
): Promise<Startup | null> => {
  const result = await pool.query<StartupRow>(
    `UPDATE startups
     SET name = $2,
         slug = $3,
         tagline = $4,
         description = $5,
         problem = $6,
         solution = $7,
         category = $8,
         stage = $9,
         country = $10,
         city = $11,
         logo_url = $12,
         cover_image_url = $13,
         metrics = $14,
         needs_right_now = $15,
         spotify_episode_url = $16,
         audio_url = $17,
         status = COALESCE($18::startup_status, status),
         updated_at = now()
     WHERE id = $1
     RETURNING ${STARTUP_COLUMNS}`,
    [
      input.id,
      input.name,
      input.slug,
      input.tagline,
      input.description,
      input.problem,
      input.solution,
      input.category,
      input.stage,
      input.country,
      input.city ?? null,
      input.logoUrl ?? null,
      input.coverImageUrl ?? null,
      input.metrics ?? null,
      input.needsRightNow,
      input.spotifyEpisodeUrl ?? null,
      input.audioUrl ?? null,
      input.status ?? null,
    ],
  );

  const row = result.rows[0];
  return row ? mapStartupRow(row) : null;
};
