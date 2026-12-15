import type pg from "pg";
import { isUniqueViolation } from "../../../../db/errors/isUniqueViolation.js";
import { AppError } from "../../../../http/errors/AppError.js";
import type { UserRole } from "../../../users/model/User.js";
import { findStartupById } from "../../repo/read/findStartupById.js";
import { updateStartup as updateStartupRepo, type UpdateStartupRowInput } from "../../repo/write/updateStartup.js";
import type { Startup } from "../../model/Startup.js";

export type UpdateStartupInput = Omit<UpdateStartupRowInput, "id">;

export const updateStartup = async (
  pool: pg.Pool,
  id: string,
  userId: string,
  actorRole: UserRole,
  input: UpdateStartupInput,
): Promise<Startup> => {
  const existing = await findStartupById(pool, id);
  if (!existing) {
    throw new AppError({
      statusCode: 404,
      code: "STARTUP_NOT_FOUND",
      message: "Startup not found",
    });
  }

  if (existing.founderUid !== userId && actorRole !== "admin") {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "Only the founder or an admin can edit this startup",
    });
  }

  if (input.status && actorRole !== "admin") {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "Only admins can change startup status",
    });
  }

  let updated: Startup | null;
  try {
    updated = await updateStartupRepo(pool, { ...input, id });
  } catch (error) {
    // PUT includes the slug, so a rename can hit another startup's unique index.
    if (isUniqueViolation(error)) {
      throw new AppError({
        statusCode: 409,
        code: "SLUG_ALREADY_IN_USE",
        message: "This startup slug is already in use",
        errors: { slug: ["Slug is already in use"] },
      });
    }

    throw error;
  }

  if (!updated) {
    throw new AppError({
      statusCode: 404,
      code: "STARTUP_NOT_FOUND",
      message: "Startup not found",
    });
  }

  return updated;
};
