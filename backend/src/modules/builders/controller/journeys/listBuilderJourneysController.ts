import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { readPagination } from "../../../../http/validation/readQuery.js";
import { listBuilderJourneys } from "../../../journeys/service/read/listBuilderJourneys.js";

export const listBuilderJourneysController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pagination = readPagination(req);
      const result = await listBuilderJourneys(
        pool,
        readParam(req.params.username),
        pagination.limit,
        pagination.offset,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Build logs loaded",
          data: { journeys: result.entries },
          code: "BUILDER_JOURNEYS_FOUND",
          requestId: req.requestId,
          meta: { total: result.total, limit: pagination.limit, page: pagination.page },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
