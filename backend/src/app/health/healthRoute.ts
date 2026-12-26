import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../http/response/envelope.js";

export const healthRoute = (pool: pg.Pool) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await pool.query("SELECT 1");
      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "API is healthy",
          data: { service: "the-startup-lens-backend", database: "ok" },
          code: "HEALTH_OK",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
