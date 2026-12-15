import type pg from "pg";
import { listEvents as listEventsRepo, type ListEventsFilters } from "../../repo/read/listEvents.js";
import type { Event } from "../../model/Event.js";

export const listEvents = async (
  pool: pg.Pool,
  filters: ListEventsFilters,
  limit: number,
  offset: number,
): Promise<{ events: Event[]; total: number }> => {
  return listEventsRepo(pool, filters, limit, offset);
};
