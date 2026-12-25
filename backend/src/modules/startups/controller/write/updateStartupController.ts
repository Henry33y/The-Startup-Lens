import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { readUuid } from "../../../../http/validation/uuid/readUuid.js";
import { updateStartup } from "../../service/write/updateStartup.js";
import { parseStartupUpdateBody } from "../../validation/parseStartupUpdateBody.js";

export const updateStartupController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const input = parseStartupUpdateBody(parseJsonObject(req.body));

      const startup = await updateStartup(
        pool,
        readUuid(readParam(req.params.id), "id"),
        req.auth.id,
        req.auth.role,
        input,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Startup updated",
          data: { startup },
          code: "STARTUP_UPDATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
