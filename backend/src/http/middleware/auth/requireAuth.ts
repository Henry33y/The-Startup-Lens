import type { NextFunction, Request, Response } from "express";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { AppError } from "../../errors/AppError.js";
import { verifyAccessToken } from "../../../modules/auth/token/verifyAccessToken.js";

export type AuthenticatedUser = {
  id: string;
  role: "builder" | "admin";
};

declare module "express-serve-static-core" {
  interface Request {
    auth?: AuthenticatedUser;
  }
}

export const requireAuth = (auth: AuthConfig) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const token = req.cookies?.[auth.jwtCookieName];

    if (typeof token !== "string" || token.length === 0) {
      next(
        new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        }),
      );
      return;
    }

    try {
      const payload = verifyAccessToken(token, auth);
      req.auth = { id: payload.sub, role: payload.role };
      next();
    } catch {
      // Invalid/expired tokens are treated as unauthenticated. We do not throw the
      // JWT library error to clients because it leaks verification details.
      next(
        new AppError({
          statusCode: 401,
          code: "INVALID_TOKEN",
          message: "Authentication token is invalid or expired",
        }),
      );
    }
  };
};
