import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readRequiredString } from "../../../../http/validation/readFields.js";
import { createConnection } from "../../service/write/createConnection.js";

export const createConnectionController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const body = parseJsonObject(req.body);
      const connection = await createConnection(pool, req.auth.id, {
        toUsername: readRequiredString(body, "toUsername"),
        message: readRequiredString(body, "message"),
      });

      res.status(201).json(
        successEnvelope({
          httpStatus: 201,
          message: "Introduction request sent",
          data: { connection },
          code: "CONNECTION_CREATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
