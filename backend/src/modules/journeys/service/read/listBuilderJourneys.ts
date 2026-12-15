import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findBuilderByUsername } from "../../../builders/repo/read/findBuilderByUsername.js";
import { listJourneysByBuilderId } from "../../repo/read/listJourneysByBuilderId.js";
import type { JourneyEntry } from "../../model/JourneyEntry.js";

export type BuilderJourneysResult = {
  entries: JourneyEntry[];
  total: number;
};

export const listBuilderJourneys = async (
  pool: pg.Pool,
  username: string,
  limit: number,
  offset: number,
): Promise<BuilderJourneysResult> => {
  const builder = await findBuilderByUsername(pool, username);

  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_NOT_FOUND",
      message: "Builder profile not found",
    });
  }

  return listJourneysByBuilderId(pool, builder.id, limit, offset);
};
