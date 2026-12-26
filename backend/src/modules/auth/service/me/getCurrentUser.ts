import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findUserById } from "../../../users/repo/read/findUserById.js";
import type { User } from "../../../users/model/User.js";
import { promoteAdminIfListed } from "../admin/promoteAdmin.js";

export const getCurrentUser = async (pool: pg.Pool, userId: string, adminEmails: string[] = []): Promise<User> => {
  const user = await findUserById(pool, userId);

  // The cookie may still be valid after the user record is deleted/disabled.
  // Treat that as unauthenticated so the client can clear state and re-login.
  if (!user) {
    throw new AppError({
      statusCode: 401,
      code: "AUTH_INVALID",
      message: "Authentication is no longer valid",
    });
  }

  return promoteAdminIfListed(pool, user, adminEmails);
};
