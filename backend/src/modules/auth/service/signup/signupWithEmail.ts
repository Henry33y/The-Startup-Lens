import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { hashPassword } from "../../password/hashPassword.js";
import { createUser } from "../../../users/repo/write/createUser.js";
import { findUserByEmail } from "../../../users/repo/read/findUserByEmail.js";
import type { User } from "../../../users/model/User.js";
import { isAdminEmail } from "../admin/promoteAdmin.js";

export type SignupInput = {
  adminEmails?: string[];
  email: string;
  password: string;
  displayName: string;
};

const MIN_PASSWORD_LENGTH = 6;

export const signupWithEmail = async (pool: pg.Pool, input: SignupInput): Promise<User> => {
  const email = input.email.trim().toLowerCase();
  const displayName = input.displayName.trim();

  if (input.password.length < MIN_PASSWORD_LENGTH) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { password: [`Password must be at least ${MIN_PASSWORD_LENGTH} characters`] },
    });
  }

  const existing = await findUserByEmail(pool, email);
  if (existing) {
    // 409 makes the conflict explicit for clients; message is safe to show directly.
    throw new AppError({
      statusCode: 409,
      code: "EMAIL_ALREADY_IN_USE",
      message: "An account with this email address already exists",
      errors: { email: ["Email is already in use"] },
    });
  }

  const passwordHash = await hashPassword(input.password);

  return createUser(pool, {
    email,
    passwordHash,
    displayName,
    provider: "email",
    role: isAdminEmail(email, input.adminEmails) ? "admin" : "builder",
  });
};
