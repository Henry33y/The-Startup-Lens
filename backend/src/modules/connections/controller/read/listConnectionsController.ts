import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { CONNECTION_STATUSES } from "../../model/Connection.js";
import { listConnections } from "../../service/read/listConnections.js";

export const listConnectionsController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const connections = await listConnections(
        pool,
        req.auth.id,
        parseEnum(req.query.status, CONNECTION_STATUSES, "status"),
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Connections loaded",
          data: { connections },
          code: "CONNECTIONS_LISTED",
          requestId: req.requestId,
          meta: { total: connections.length },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
