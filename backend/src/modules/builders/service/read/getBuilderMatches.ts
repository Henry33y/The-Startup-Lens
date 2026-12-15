import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findBuilderByUserId } from "../../repo/read/findBuilderByUserId.js";
import { findBuilderMatches as findMatchesRepo, type BuilderMatch } from "../../repo/matches/findBuilderMatches.js";

const MATCH_LIMIT = 12;

export const getBuilderMatches = async (
  pool: pg.Pool,
  userId: string,
): Promise<BuilderMatch[]> => {
  const builder = await findBuilderByUserId(pool, userId);

  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_PROFILE_REQUIRED",
      message: "Create a builder profile before viewing matches",
    });
  }

  // Matching on shared "looking for" tags keeps the first version explainable:
  // every result has at least one explicit reason to connect.
  return findMatchesRepo(pool, builder.lookingFor, builder.id, MATCH_LIMIT);
};
