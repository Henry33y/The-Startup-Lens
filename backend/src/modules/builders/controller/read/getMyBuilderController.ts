import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { getBuilderByUserId } from "../../service/read/getBuilderByUserId.js";

export const getMyBuilderController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const builder = await getBuilderByUserId(pool, req.auth.id);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Builder loaded",
          data: { builder },
          code: "BUILDER_FOUND",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
