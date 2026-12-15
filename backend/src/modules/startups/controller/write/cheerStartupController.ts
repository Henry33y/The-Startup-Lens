import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { readUuid } from "../../../../http/validation/uuid/readUuid.js";
import { cheerStartup } from "../../service/write/cheerStartup.js";

export const cheerStartupController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const startup = await cheerStartup(pool, readUuid(readParam(req.params.id), "id"));

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Cheer added",
          data: { startup },
          code: "STARTUP_CHEERED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
