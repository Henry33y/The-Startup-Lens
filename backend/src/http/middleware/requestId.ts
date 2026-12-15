import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

declare module "express-serve-static-core" {
  interface Request {
    requestId: string;
  }
}

// Request IDs are attached at the edge so logs and error envelopes can be traced
// back to the same request without exposing internal stack details.
export const requestId = (req: Request, _res: Response, next: NextFunction): void => {
  const incoming = req.header("x-request-id");
  req.requestId = incoming && incoming.trim().length > 0 ? incoming : randomUUID();
  next();
};
