import type pg from "pg";
import { isUniqueViolation } from "../../../../db/errors/isUniqueViolation.js";
import { AppError } from "../../../../http/errors/AppError.js";
import { findUserById } from "../../../users/repo/read/findUserById.js";
import { findBuilderByUserId } from "../../repo/read/findBuilderByUserId.js";
import { findBuilderByUsername } from "../../repo/read/findBuilderByUsername.js";
import { createBuilder as createBuilderRepo, type CreateBuilderInput } from "../../repo/write/createBuilder.js";
import type { Builder } from "../../model/Builder.js";

export type CreateBuilderServiceInput = Omit<CreateBuilderInput, "userId">;

export const createBuilder = async (
  pool: pg.Pool,
  userId: string,
  input: CreateBuilderServiceInput,
): Promise<Builder> => {
  const user = await findUserById(pool, userId);
  if (!user) {
    throw new AppError({
      statusCode: 404,
      code: "USER_NOT_FOUND",
      message: "User account not found",
    });
  }

  const existingProfile = await findBuilderByUserId(pool, userId);
  if (existingProfile) {
    throw new AppError({
      statusCode: 409,
      code: "BUILDER_PROFILE_EXISTS",
      message: "A builder profile already exists for this account",
    });
  }

  const usernameTaken = await findBuilderByUsername(pool, input.username);
  if (usernameTaken) {
    throw new AppError({
      statusCode: 409,
      code: "USERNAME_ALREADY_IN_USE",
      message: "This username is already in use",
      errors: { username: ["Username is already in use"] },
    });
  }

  try {
    return await createBuilderRepo(pool, { ...input, userId });
  } catch (error) {
    // Two simultaneous requests can pass the pre-check above. The unique index is
    // the real guard, so translate its violation into the same client-facing 409.
    if (isUniqueViolation(error)) {
      throw new AppError({
        statusCode: 409,
        code: "USERNAME_ALREADY_IN_USE",
        message: "This username is already in use",
        errors: { username: ["Username is already in use"] },
      });
    }

    throw error;
  }
};
