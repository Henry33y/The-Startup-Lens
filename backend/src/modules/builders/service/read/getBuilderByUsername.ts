import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findBuilderByUsername } from "../../repo/read/findBuilderByUsername.js";
import type { Builder } from "../../model/Builder.js";

export const getBuilderByUsername = async (
  pool: pg.Pool,
  username: string,
): Promise<Builder> => {
  const builder = await findBuilderByUsername(pool, username);

  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_NOT_FOUND",
      message: "Builder profile not found",
    });
  }

  return builder;
};
