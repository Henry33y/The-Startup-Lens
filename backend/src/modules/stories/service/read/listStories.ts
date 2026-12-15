import type pg from "pg";
import { listStories as listStoriesRepo, type ListStoriesFilters } from "../../repo/read/listStories.js";
import type { Story } from "../../model/Story.js";

export const listStories = async (
  pool: pg.Pool,
  filters: ListStoriesFilters,
  limit: number,
  offset: number,
): Promise<{ stories: Story[]; total: number }> => {
  return listStoriesRepo(pool, filters, limit, offset);
};
