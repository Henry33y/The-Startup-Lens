import type pg from "pg";
import { listStartups as listStartupsRepo, type ListStartupsFilters } from "../../repo/read/listStartups.js";
import type { Startup } from "../../model/Startup.js";

export type ListStartupsResult = {
  startups: Startup[];
  total: number;
};

export const listStartups = async (
  pool: pg.Pool,
  filters: ListStartupsFilters,
  limit: number,
  offset: number,
): Promise<ListStartupsResult> => {
  return listStartupsRepo(pool, filters, limit, offset);
};
