import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { AppError } from "../../errors/AppError.js";
import { requireAuth } from "./requireAuth.js";
import { findUserById } from "../../../modules/users/repo/read/findUserById.js";
import { promoteAdminIfListed } from "../../../modules/auth/service/admin/promoteAdmin.js";

// Admin checks read the current DB role (not only the JWT claim) so promotion
// via ADMIN_EMAILS and demotion take effect without waiting for token expiry.
export const requireAdmin = (pool: pg.Pool, auth: AuthConfig) => {
  const authMiddleware = requireAuth(auth);
  return (req: Request, res: Response, next: NextFunction): void => {
    authMiddleware(req, res, (error?: unknown) => {
      if (error) { next(error); return; }
      void (async () => {
        if (!req.auth) throw new AppError({ statusCode: 401, code: "AUTH_REQUIRED", message: "Authentication required" });
        const found = await findUserById(pool, req.auth.id);
        if (!found) throw new AppError({ statusCode: 401, code: "AUTH_INVALID", message: "Authentication is no longer valid" });
        const user = await promoteAdminIfListed(pool, found, auth.adminEmails);
        if (user.role !== "admin") throw new AppError({ statusCode: 403, code: "ADMIN_REQUIRED", message: "Admin access required" });
        req.auth = { id: user.id, role: "admin" };
        next();
      })().catch(next);
    });
  };
};
