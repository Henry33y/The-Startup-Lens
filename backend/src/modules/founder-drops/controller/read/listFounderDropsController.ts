import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readPagination, readQueryString } from "../../../../http/validation/readQuery.js";
import { listFounderDrops } from "../../service/read/listFounderDrops.js";

export const listFounderDropsController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pagination = readPagination(req);
      const result = await listFounderDrops(
        pool,
        readQueryString(req, "q"),
        pagination.limit,
        pagination.offset,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Founder drops loaded",
          data: { drops: result.drops },
          code: "FOUNDER_DROPS_LISTED",
          requestId: req.requestId,
          meta: { total: result.total, limit: pagination.limit, page: pagination.page },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
