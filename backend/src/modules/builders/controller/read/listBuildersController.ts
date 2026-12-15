import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readPagination, readQueryString } from "../../../../http/validation/readQuery.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { LOOKING_FOR_TAGS } from "../../model/LookingForTag.js";
import { STAGES } from "../../../shared/model/Stage.js";
import { listBuilders } from "../../service/read/listBuilders.js";

export const listBuildersController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pagination = readPagination(req);
      const result = await listBuilders(
        pool,
        {
          q: readQueryString(req, "q"),
          country: readQueryString(req, "country"),
          stage: parseEnum(req.query.stage, STAGES, "stage"),
          lookingFor: parseEnum(req.query.lookingFor, LOOKING_FOR_TAGS, "lookingFor"),
        },
        pagination.limit,
        pagination.offset,
      );

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Builders loaded",
          data: { builders: result.builders },
          code: "BUILDERS_LISTED",
          requestId: req.requestId,
          meta: { total: result.total, limit: pagination.limit, page: pagination.page },
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
