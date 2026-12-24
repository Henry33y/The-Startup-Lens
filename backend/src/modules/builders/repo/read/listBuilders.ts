import type pg from "pg";
import { mapBuilderRow, type BuilderRow } from "../../mappers/mapBuilderRow.js";
import type { Builder } from "../../model/Builder.js";
import type { LookingForTag } from "../../model/LookingForTag.js";
import type { Stage } from "../../../shared/model/Stage.js";

export type ListBuildersFilters = {
  q?: string;
  country?: string;
  stage?: Stage;
  lookingFor?: LookingForTag;
};

export type Page<T> = {
  items: T[];
  total: number;
};

export const listBuilders = async (
  pool: pg.Pool,
  filters: ListBuildersFilters,
  limit: number,
  offset: number,
): Promise<Page<Builder>> => {
  const result = await pool.query<BuilderRow & { total_count: string }>(
    `SELECT id, user_id, username, display_name, role, bio, country, city,
            avatar_url, skills, looking_for::text[] AS looking_for, startup_name, startup_ids,
            stage, featured, badges, created_at, updated_at,
            COUNT(*) OVER() AS total_count
     FROM builders
     WHERE ($1::text IS NULL OR username ILIKE '%' || $1 || '%'
       OR display_name ILIKE '%' || $1 || '%'
       OR startup_name ILIKE '%' || $1 || '%')
       AND ($2::text IS NULL OR country ILIKE '%' || $2 || '%')
       AND ($3::stage IS NULL OR stage = $3)
       AND ($4::looking_for_tag IS NULL OR $4 = ANY(looking_for))
     ORDER BY featured DESC, created_at DESC
     LIMIT $5 OFFSET $6`,
    [
      filters.q ?? null,
      filters.country ?? null,
      filters.stage ?? null,
      filters.lookingFor ?? null,
      limit,
      offset,
    ],
  );

  const total = result.rows[0] ? Number(result.rows[0].total_count) : 0;
  return {
    items: result.rows.map(mapBuilderRow),
    total,
  };
};
