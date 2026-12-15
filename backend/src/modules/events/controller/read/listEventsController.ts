import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readPagination, readQueryBoolean, readQueryString } from "../../../../http/validation/readQuery.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { EVENT_CATEGORIES, EVENT_TYPES } from "../../model/Event.js";
import { listEvents } from "../../service/read/listEvents.js";

export const listEventsController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pagination = readPagination(req);
      const result = await listEvents(
        pool,
        {
          q: readQueryString(req, "q"),
          type: parseEnum(req.query.type, EVENT_TYPES, "type"),
          category: parseEnum(req.query.category, EVENT_CATEGORIES, "category"),
          country: readQueryString(req, "country"),
          featured: readQueryBoolean(req, "featured"),
        },
        pagination.limit,
        pagination.offset,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Events loaded",
          data: { events: result.events },
          code: "EVENTS_LISTED",
          requestId: req.requestId,
          meta: { total: result.total, limit: pagination.limit, page: pagination.page },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
