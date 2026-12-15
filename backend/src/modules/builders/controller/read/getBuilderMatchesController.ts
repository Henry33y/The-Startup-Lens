import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { getBuilderMatches } from "../../service/read/getBuilderMatches.js";

export const getBuilderMatchesController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const matches = await getBuilderMatches(pool, req.auth.id);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Builder matches loaded",
          data: { matches },
          code: "BUILDER_MATCHES_FOUND",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
