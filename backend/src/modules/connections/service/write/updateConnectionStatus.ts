import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import type { UserRole } from "../../../users/model/User.js";
import { findBuilderByUsername } from "../../../builders/repo/read/findBuilderByUsername.js";
import { findConnectionById } from "../../repo/read/findConnectionById.js";
import { updateConnectionStatus as updateConnectionStatusRepo } from "../../repo/write/updateConnectionStatus.js";
import type { Connection, ConnectionStatus } from "../../model/Connection.js";

export const updateConnectionStatus = async (
  pool: pg.Pool,
  id: string,
  userId: string,
  actorRole: UserRole,
  status: ConnectionStatus,
): Promise<Connection> => {
  if (status === "pending") {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { status: ["Must be accepted or declined"] },
    });
  }

  const connection = await findConnectionById(pool, id);
  if (!connection) {
    throw new AppError({
      statusCode: 404,
      code: "CONNECTION_NOT_FOUND",
      message: "Introduction request not found",
    });
  }

  const recipient = await findBuilderByUsername(pool, connection.toUsername);
  if (recipient?.userId !== userId && actorRole !== "admin") {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "Only the recipient can respond to this introduction request",
    });
  }

  const updated = await updateConnectionStatusRepo(pool, id, status);
  if (!updated) {
    throw new AppError({
      statusCode: 404,
      code: "CONNECTION_NOT_FOUND",
      message: "Introduction request not found",
    });
  }

  return updated;
};
