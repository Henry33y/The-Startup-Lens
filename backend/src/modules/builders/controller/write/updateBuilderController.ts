import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { parseUpdateBuilderBody } from "../../validation/parseUpdateBuilderBody.js";
import { updateBuilder } from "../../service/write/updateBuilder.js";

export const updateBuilderController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const input = parseUpdateBuilderBody(parseJsonObject(req.body));
      const builder = await updateBuilder(pool, req.auth.id, input);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Builder profile updated",
          data: { builder },
          code: "BUILDER_UPDATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
