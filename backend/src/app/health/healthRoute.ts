import type { Request, Response } from "express";
import { successEnvelope } from "../../http/response/envelope.js";

export const healthRoute = (req: Request, res: Response): void => {
  res.status(200).json(
    successEnvelope({
      httpStatus: 200,
      message: "API is healthy",
      data: { service: "the-startup-lens-backend" },
      code: "HEALTH_OK",
      requestId: req.requestId,
    }),
  );
};
