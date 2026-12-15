import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readPagination, readQueryBoolean, readQueryString } from "../../../../http/validation/readQuery.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { STORY_CATEGORIES } from "../../model/Story.js";
import { listStories } from "../../service/read/listStories.js";

export const listStoriesController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pagination = readPagination(req);
      const result = await listStories(
        pool,
        {
          q: readQueryString(req, "q"),
          category: parseEnum(req.query.category, STORY_CATEGORIES, "category"),
          featured: readQueryBoolean(req, "featured"),
        },
        pagination.limit,
        pagination.offset,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Stories loaded",
          data: { stories: result.stories },
          code: "STORIES_LISTED",
          requestId: req.requestId,
          meta: { total: result.total, limit: pagination.limit, page: pagination.page },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
