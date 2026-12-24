import type pg from "pg";
import { mapStartupRow, type StartupRow } from "../../mappers/mapStartupRow.js";
import { STARTUP_COLUMNS } from "../startupColumns.js";
import type { Category } from "../../../shared/model/Category.js";
import type { Stage } from "../../../shared/model/Stage.js";
import type { Startup } from "../../model/Startup.js";
import type { StartupFounder } from "../../model/StartupFounder.js";
import type { StartupMetrics } from "../../model/StartupMetrics.js";
import type { StartupStatus } from "../../model/Startup.js";

export type CreateStartupRowInput = {
  founderUid: string;
  builderId: string;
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
  founderIds: string[];
  founders: StartupFounder[];
  logoUrl?: string;
  coverImageUrl?: string;
  metrics?: StartupMetrics;
  needsRightNow: string[];
  spotifyEpisodeUrl?: string;
  audioUrl?: string;
  status: StartupStatus;
};

export const createStartup = async (
  pool: pg.Pool,
  input: CreateStartupRowInput,
): Promise<Startup> => {
  const client = await pool.connect();

  try {
    // The startup and the builder's startup_ids list must move together. A
    // partial write would leave public profiles missing their own ventures.
    await client.query("BEGIN");

    // node-postgres serializes JS arrays as Postgres array literals, so the jsonb
    // founders payload must be stringified explicitly before it reaches the query.
    const result = await client.query<StartupRow>(
      `INSERT INTO startups
         (founder_uid, name, slug, tagline, description, problem, solution,
          category, stage, country, city, founder_ids, founders, logo_url,
          cover_image_url, metrics, needs_right_now, spotify_episode_url,
          audio_url, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14,
               $15, $16, $17, $18, $19, $20)
       RETURNING ${STARTUP_COLUMNS}`,
      [
        input.founderUid,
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
        input.founderIds,
        JSON.stringify(input.founders),
        input.logoUrl ?? null,
        input.coverImageUrl ?? null,
        input.metrics ?? null,
        input.needsRightNow,
        input.spotifyEpisodeUrl ?? null,
        input.audioUrl ?? null,
        input.status,
      ],
    );

    const row = result.rows[0];
    if (!row) {
      throw new Error("Startup insert returned no row");
    }

    await client.query(
      `UPDATE builders
       SET startup_ids = array_append(startup_ids, $2), updated_at = now()
       WHERE id = $1 AND NOT ($2 = ANY(startup_ids))`,
      [input.builderId, row.id],
    );

    await client.query("COMMIT");
    return mapStartupRow(row);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
