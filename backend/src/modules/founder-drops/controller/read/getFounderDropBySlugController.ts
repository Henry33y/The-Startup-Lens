import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { getFounderDropBySlug } from "../../service/read/getFounderDropBySlug.js";

export const getFounderDropBySlugController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const drop = await getFounderDropBySlug(pool, readParam(req.params.slug));

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Founder drop loaded",
          data: { drop },
          code: "FOUNDER_DROP_FOUND",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
