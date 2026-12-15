import type pg from "pg";
import { mapConnectionRow, type ConnectionRow } from "../../mappers/mapConnectionRow.js";
import type { Connection } from "../../model/Connection.js";

export const findConnectionById = async (
  pool: pg.Pool,
  id: string,
): Promise<Connection | null> => {
  const result = await pool.query<ConnectionRow>(
    `SELECT id, from_uid, from_name, to_username, to_name, message, status, created_at
     FROM connections
     WHERE id = $1
     LIMIT 1`,
    [id],
  );

  const row = result.rows[0];
  return row ? mapConnectionRow(row) : null;
};
