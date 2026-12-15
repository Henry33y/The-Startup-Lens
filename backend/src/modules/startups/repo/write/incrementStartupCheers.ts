import type pg from "pg";
import { mapStartupRow, type StartupRow } from "../../mappers/mapStartupRow.js";
import { STARTUP_COLUMNS } from "../startupColumns.js";
import type { Startup } from "../../model/Startup.js";

export const incrementStartupCheers = async (
  pool: pg.Pool,
  id: string,
): Promise<Startup | null> => {
  const result = await pool.query<StartupRow>(
    `UPDATE startups
     SET cheers_count = cheers_count + 1
     WHERE id = $1
     RETURNING ${STARTUP_COLUMNS}`,
    [id],
  );

  const row = result.rows[0];
  return row ? mapStartupRow(row) : null;
};
