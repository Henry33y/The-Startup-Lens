import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readParam } from "../../../../http/validation/params/readParam.js";
import { getBuilderByUsername } from "../../service/read/getBuilderByUsername.js";

export const getBuilderByUsernameController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const builder = await getBuilderByUsername(pool, readParam(req.params.username));

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Builder loaded",
          data: { builder },
          code: "BUILDER_FOUND",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
