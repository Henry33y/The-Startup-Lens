import type pg from "pg";
import { mapConnectionRow, type ConnectionRow } from "../../mappers/mapConnectionRow.js";
import type { Connection } from "../../model/Connection.js";

export const findPendingConnection = async (
  pool: pg.Pool,
  fromUid: string,
  toUsername: string,
): Promise<Connection | null> => {
  const result = await pool.query<ConnectionRow>(
    `SELECT id, from_uid, from_name, to_username, to_name, message, status, created_at
     FROM connections
     WHERE from_uid = $1 AND to_username = $2 AND status = 'pending'
     LIMIT 1`,
    [fromUid, toUsername],
  );

  const row = result.rows[0];
  return row ? mapConnectionRow(row) : null;
};
