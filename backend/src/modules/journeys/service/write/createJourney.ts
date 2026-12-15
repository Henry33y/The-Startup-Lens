import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import type { UserRole } from "../../../users/model/User.js";
import { findBuilderByUserId } from "../../../builders/repo/read/findBuilderByUserId.js";
import { findStartupById } from "../../../startups/repo/read/findStartupById.js";
import { createJourney as createJourneyRepo, type CreateJourneyInput } from "../../repo/write/createJourney.js";
import type { JourneyEntry } from "../../model/JourneyEntry.js";

export type CreateJourneyServiceInput = Omit<CreateJourneyInput, "builderId"> & {
  builderId?: string;
};

export const createJourney = async (
  pool: pg.Pool,
  userId: string,
  actorRole: UserRole,
  input: CreateJourneyServiceInput,
): Promise<JourneyEntry> => {
  const builder = await findBuilderByUserId(pool, userId);

  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_PROFILE_REQUIRED",
      message: "Create a builder profile before posting build logs",
    });
  }

  if (input.builderId && input.builderId !== builder.id) {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "You can only post build logs for your own profile",
    });
  }

  if (input.startupId) {
    const startup = await findStartupById(pool, input.startupId);

    if (!startup) {
      throw new AppError({
        statusCode: 404,
        code: "STARTUP_NOT_FOUND",
        message: "Startup not found",
      });
    }

    if (startup.founderUid !== userId && actorRole !== "admin") {
      throw new AppError({
        statusCode: 403,
        code: "FORBIDDEN",
        message: "You can only post build logs for your own startup",
      });
    }
  }

  return createJourneyRepo(pool, {
    ...input,
    builderId: builder.id,
  });
};
