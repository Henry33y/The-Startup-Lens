import type pg from "pg";
import { mapConnectionRow, type ConnectionRow } from "../../mappers/mapConnectionRow.js";
import type { ConnectionStatus } from "../../model/Connection.js";
import type { Connection } from "../../model/Connection.js";

export const listConnections = async (
  pool: pg.Pool,
  fromUid: string,
  toUsername: string | undefined,
  status: ConnectionStatus | undefined,
): Promise<Connection[]> => {
  const result = await pool.query<ConnectionRow>(
    `SELECT id, from_uid, from_name, to_username, to_name, message, status, created_at
     FROM connections
     WHERE (from_uid = $1 OR to_username = $2::text)
       AND ($3::connection_status IS NULL OR status = $3)
     ORDER BY created_at DESC`,
    [fromUid, toUsername ?? null, status ?? null],
  );

  return result.rows.map(mapConnectionRow);
};
