import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { createStartup } from "../../service/write/createStartup.js";
import { parseStartupBody } from "../../validation/parseStartupBody.js";

export const createStartupController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const input = parseStartupBody(parseJsonObject(req.body));
      const startup = await createStartup(pool, req.auth.id, req.auth.role, input);

      res.status(201).json(
        successEnvelope({
          httpStatus: 201,
          message: "Startup submitted for review",
          data: { startup },
          code: "STARTUP_CREATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
