import type pg from "pg";
import { mapStartupRow, type StartupRow } from "../../mappers/mapStartupRow.js";
import { STARTUP_COLUMNS } from "../startupColumns.js";
import type { Startup } from "../../model/Startup.js";

export const findStartupById = async (
  pool: pg.Pool,
  id: string,
): Promise<Startup | null> => {
  const result = await pool.query<StartupRow>(
    `SELECT ${STARTUP_COLUMNS}
     FROM startups
     WHERE id = $1
     LIMIT 1`,
    [id],
  );

  const row = result.rows[0];
  return row ? mapStartupRow(row) : null;
};
