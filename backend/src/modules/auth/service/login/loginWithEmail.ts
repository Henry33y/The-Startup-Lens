import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { verifyPasswordHash } from "../../password/hashPassword.js";
import { findUserByEmail } from "../../../users/repo/read/findUserByEmail.js";
import type { User } from "../../../users/model/User.js";
import { promoteAdminIfListed } from "../admin/promoteAdmin.js";

export type LoginInput = {
  adminEmails?: string[];
  email: string;
  password: string;
};

export const loginWithEmail = async (pool: pg.Pool, input: LoginInput): Promise<User> => {
  const email = input.email.trim().toLowerCase();
  const user = await findUserByEmail(pool, email);

  // Same error for missing user, wrong password, and OAuth-only account to avoid
  // account enumeration and to keep the client flow simple.
  const invalidCredentials = new AppError({
    statusCode: 401,
    code: "INVALID_CREDENTIALS",
    message: "Invalid email address or password",
  });

  if (!user || !user.passwordHash) {
    throw invalidCredentials;
  }

  const matches = await verifyPasswordHash(input.password, user.passwordHash);
  if (!matches) {
    throw invalidCredentials;
  }

  return promoteAdminIfListed(pool, user, input.adminEmails);
};
