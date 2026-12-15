import type pg from "pg";
import { mapJourneyRow, type JourneyRow } from "../../mappers/mapJourneyRow.js";
import type { JourneyEntry } from "../../model/JourneyEntry.js";

export const listJourneysByBuilderId = async (
  pool: pg.Pool,
  builderId: string,
  limit: number,
  offset: number,
): Promise<{ entries: JourneyEntry[]; total: number }> => {
  const result = await pool.query<JourneyRow & { total_count: string }>(
    `SELECT id, builder_id, startup_id, title, description, type, date,
            media_url, created_at, COUNT(*) OVER() AS total_count
     FROM journey_entries
     WHERE builder_id = $1
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3`,
    [builderId, limit, offset],
  );

  return {
    entries: result.rows.map(mapJourneyRow),
    total: result.rows[0] ? Number(result.rows[0].total_count) : 0,
  };
};
