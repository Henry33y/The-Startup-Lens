import type pg from "pg";
import { mapConnectionRow, type ConnectionRow } from "../../mappers/mapConnectionRow.js";
import type { ConnectionStatus } from "../../model/Connection.js";
import type { Connection } from "../../model/Connection.js";

export const updateConnectionStatus = async (
  pool: pg.Pool,
  id: string,
  status: ConnectionStatus,
): Promise<Connection | null> => {
  const result = await pool.query<ConnectionRow>(
    `UPDATE connections
     SET status = $2
     WHERE id = $1
     RETURNING id, from_uid, from_name, to_username, to_name, message, status, created_at`,
    [id, status],
  );

  const row = result.rows[0];
  return row ? mapConnectionRow(row) : null;
};
