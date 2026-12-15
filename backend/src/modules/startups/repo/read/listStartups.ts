import type pg from "pg";
import { mapStartupRow, type StartupRow } from "../../mappers/mapStartupRow.js";
import { STARTUP_COLUMNS } from "../startupColumns.js";
import type { Category } from "../../../shared/model/Category.js";
import type { Stage } from "../../../shared/model/Stage.js";
import type { Startup } from "../../model/Startup.js";
import type { StartupStatus } from "../../model/Startup.js";

export type ListStartupsFilters = {
  q?: string;
  category?: Category;
  stage?: Stage;
  country?: string;
  featured?: boolean;
  status?: StartupStatus;
};

export type StartupPage = {
  startups: Startup[];
  total: number;
};

export const listStartups = async (
  pool: pg.Pool,
  filters: ListStartupsFilters,
  limit: number,
  offset: number,
): Promise<StartupPage> => {
  const result = await pool.query<StartupRow & { total_count: string }>(
    `SELECT ${STARTUP_COLUMNS}, COUNT(*) OVER() AS total_count
     FROM startups
     WHERE ($1::text IS NULL OR name ILIKE '%' || $1 || '%'
       OR tagline ILIKE '%' || $1 || '%'
       OR description ILIKE '%' || $1 || '%')
       AND ($2::category IS NULL OR category = $2)
       AND ($3::stage IS NULL OR stage = $3)
       AND ($4::text IS NULL OR country ILIKE '%' || $4 || '%')
       AND ($5::boolean IS NULL OR featured = $5)
       AND COALESCE($6::startup_status, 'published'::startup_status) = status
     ORDER BY featured DESC, created_at DESC
     LIMIT $7 OFFSET $8`,
    [
      filters.q ?? null,
      filters.category ?? null,
      filters.stage ?? null,
      filters.country ?? null,
      filters.featured ?? null,
      filters.status ?? null,
      limit,
      offset,
    ],
  );

  return {
    startups: result.rows.map(mapStartupRow),
    total: result.rows[0] ? Number(result.rows[0].total_count) : 0,
  };
};
