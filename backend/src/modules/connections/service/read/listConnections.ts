import type pg from "pg";
import { findBuilderByUserId } from "../../../builders/repo/read/findBuilderByUserId.js";
import { listConnections as listConnectionsRepo } from "../../repo/read/listConnections.js";
import type { ConnectionStatus } from "../../model/Connection.js";
import type { Connection } from "../../model/Connection.js";

export const listConnections = async (
  pool: pg.Pool,
  userId: string,
  status: ConnectionStatus | undefined,
): Promise<Connection[]> => {
  // Inbound requests match on builder username, but sent requests are keyed by
  // user id. Users without a profile can still see what they have sent.
  const builder = await findBuilderByUserId(pool, userId);

  return listConnectionsRepo(pool, userId, builder?.username, status);
};
