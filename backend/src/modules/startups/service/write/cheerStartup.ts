import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { incrementStartupCheers } from "../../repo/write/incrementStartupCheers.js";
import type { Startup } from "../../model/Startup.js";

export const cheerStartup = async (
  pool: pg.Pool,
  id: string,
): Promise<Startup> => {
  const updated = await incrementStartupCheers(pool, id);

  if (!updated) {
    throw new AppError({
      statusCode: 404,
      code: "STARTUP_NOT_FOUND",
      message: "Startup not found",
    });
  }

  return updated;
};
