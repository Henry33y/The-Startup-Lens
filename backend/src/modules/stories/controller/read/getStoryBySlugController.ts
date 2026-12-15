import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { getStoryBySlug } from "../../service/read/getStoryBySlug.js";

export const getStoryBySlugController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const story = await getStoryBySlug(pool, readParam(req.params.slug));

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Story loaded",
          data: { story },
          code: "STORY_FOUND",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
