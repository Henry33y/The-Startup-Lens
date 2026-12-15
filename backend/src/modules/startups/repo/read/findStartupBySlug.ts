import type pg from "pg";
import { mapStartupRow, type StartupRow } from "../../mappers/mapStartupRow.js";
import { STARTUP_COLUMNS } from "../startupColumns.js";
import type { Startup } from "../../model/Startup.js";

export const findStartupBySlug = async (
  pool: pg.Pool,
  slug: string,
): Promise<Startup | null> => {
  const result = await pool.query<StartupRow>(
    `SELECT ${STARTUP_COLUMNS}
     FROM startups
     WHERE slug = $1 AND status = 'published'
     LIMIT 1`,
    [slug],
  );

  const row = result.rows[0];
  return row ? mapStartupRow(row) : null;
};
