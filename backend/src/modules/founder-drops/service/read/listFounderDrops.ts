import type pg from "pg";
import { listFounderDrops as listDropsRepo } from "../../repo/read/listFounderDrops.js";
import type { FounderDrop } from "../../model/FounderDrop.js";

export const listFounderDrops = async (
  pool: pg.Pool,
  q: string | undefined,
  limit: number,
  offset: number,
): Promise<{ drops: FounderDrop[]; total: number }> => {
  return listDropsRepo(pool, q, limit, offset);
};
