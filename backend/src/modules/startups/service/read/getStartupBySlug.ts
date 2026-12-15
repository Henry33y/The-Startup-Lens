import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findStartupBySlug } from "../../repo/read/findStartupBySlug.js";
import type { Startup } from "../../model/Startup.js";

export const getStartupBySlug = async (
  pool: pg.Pool,
  slug: string,
): Promise<Startup> => {
  const startup = await findStartupBySlug(pool, slug);

  if (!startup) {
    throw new AppError({
      statusCode: 404,
      code: "STARTUP_NOT_FOUND",
      message: "Startup not found",
    });
  }

  return startup;
};
