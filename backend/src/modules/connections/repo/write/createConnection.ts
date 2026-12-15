import type pg from "pg";
import { mapConnectionRow, type ConnectionRow } from "../../mappers/mapConnectionRow.js";
import type { ConnectionStatus } from "../../model/Connection.js";
import type { Connection } from "../../model/Connection.js";

export type CreateConnectionRowInput = {
  fromUid: string;
  fromName: string;
  toUsername: string;
  toName: string;
  message: string;
  status: ConnectionStatus;
};

export const createConnection = async (
  pool: pg.Pool,
  input: CreateConnectionRowInput,
): Promise<Connection> => {
  const result = await pool.query<ConnectionRow>(
    `INSERT INTO connections (from_uid, from_name, to_username, to_name, message, status)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, from_uid, from_name, to_username, to_name, message, status, created_at`,
    [
      input.fromUid,
      input.fromName,
      input.toUsername,
      input.toName,
      input.message,
      input.status,
    ],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("Connection insert returned no row");
  }

  return mapConnectionRow(row);
};
