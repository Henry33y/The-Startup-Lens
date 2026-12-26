import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../../config/auth/loadAuthConfig.js";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { toPublicUser } from "../../http/publicUser.js";
import { getCurrentUser } from "../../service/me/getCurrentUser.js";

export const meController = (pool: pg.Pool, auth: AuthConfig) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authUser = req.auth;
      if (!authUser) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const user = await getCurrentUser(pool, authUser.id, auth.adminEmails);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Current user loaded",
          data: { user: toPublicUser(user) },
          code: "AUTH_ME_OK",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
