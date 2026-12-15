import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readPagination, readQueryBoolean, readQueryString } from "../../../../http/validation/readQuery.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { CATEGORIES } from "../../../shared/model/Category.js";
import { STAGES } from "../../../shared/model/Stage.js";
import { listStartups } from "../../service/read/listStartups.js";

export const listStartupsController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pagination = readPagination(req);
      const result = await listStartups(
        pool,
        {
          q: readQueryString(req, "q"),
          category: parseEnum(req.query.category, CATEGORIES, "category"),
          stage: parseEnum(req.query.stage, STAGES, "stage"),
          country: readQueryString(req, "country"),
          featured: readQueryBoolean(req, "featured"),
        },
        pagination.limit,
        pagination.offset,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Startups loaded",
          data: { startups: result.startups },
          code: "STARTUPS_LISTED",
          requestId: req.requestId,
          meta: { total: result.total, limit: pagination.limit, page: pagination.page },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
