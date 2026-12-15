import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { readUuid } from "../../../../http/validation/uuid/readUuid.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { CONNECTION_STATUSES } from "../../model/Connection.js";
import { updateConnectionStatus } from "../../service/write/updateConnectionStatus.js";

export const updateConnectionStatusController = (pool: pg.Pool) => {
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
      const status = parseEnum(body.status, CONNECTION_STATUSES, "status");
      if (!status) {
        throw new AppError({
          statusCode: 400,
          code: "VALIDATION_ERROR",
          message: "Validation failed",
          errors: { status: ["This field is required"] },
        });
      }

      const connection = await updateConnectionStatus(
        pool,
        readUuid(readParam(req.params.id), "id"),
        req.auth.id,
        req.auth.role,
        status,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Introduction request updated",
          data: { connection },
          code: "CONNECTION_UPDATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
