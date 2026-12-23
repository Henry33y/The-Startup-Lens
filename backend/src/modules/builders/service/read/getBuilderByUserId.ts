import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findBuilderByUserId } from "../../repo/read/findBuilderByUserId.js";
import type { Builder } from "../../model/Builder.js";

export const getBuilderByUserId = async (
  pool: pg.Pool,
  userId: string,
): Promise<Builder> => {
  const builder = await findBuilderByUserId(pool, userId);

  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_NOT_FOUND",
      message: "Builder profile not found",
    });
  }

  return builder;
};
