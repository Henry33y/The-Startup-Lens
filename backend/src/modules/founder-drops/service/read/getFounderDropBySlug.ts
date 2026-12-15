import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findFounderDropBySlug } from "../../repo/read/findFounderDropBySlug.js";
import type { FounderDrop } from "../../model/FounderDrop.js";

export const getFounderDropBySlug = async (
  pool: pg.Pool,
  slug: string,
): Promise<FounderDrop> => {
  const drop = await findFounderDropBySlug(pool, slug);

  if (!drop) {
    throw new AppError({
      statusCode: 404,
      code: "FOUNDER_DROP_NOT_FOUND",
      message: "Founder drop not found",
    });
  }

  return drop;
};
