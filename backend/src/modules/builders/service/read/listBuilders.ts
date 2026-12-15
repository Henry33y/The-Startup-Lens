import type pg from "pg";
import { listBuilders as listBuildersRepo, type ListBuildersFilters } from "../../repo/read/listBuilders.js";
import type { Builder } from "../../model/Builder.js";

export type ListBuildersResult = {
  builders: Builder[];
  total: number;
};

export const listBuilders = async (
  pool: pg.Pool,
  filters: ListBuildersFilters,
  limit: number,
  offset: number,
): Promise<ListBuildersResult> => {
  const result = await listBuildersRepo(pool, filters, limit, offset);

  return {
    builders: result.items,
    total: result.total,
  };
};
