import type { Connection, ConnectionStatus } from "../model/Connection.js";

export type ConnectionRow = {
  id: string;
  from_uid: string;
  from_name: string;
  to_username: string;
  to_name: string;
  message: string;
  status: ConnectionStatus;
  created_at: Date;
};

export const mapConnectionRow = (row: ConnectionRow): Connection => {
  return {
    id: row.id,
    fromUid: row.from_uid,
    fromName: row.from_name,
    toUsername: row.to_username,
    toName: row.to_name,
    message: row.message,
    status: row.status,
    createdAt: row.created_at.toISOString(),
  };
};
