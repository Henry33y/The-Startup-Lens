import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";

type Bucket = { count: number; resetAt: number };

// Single-instance launch guard. Move to Redis/shared storage before scaling
// the API horizontally; the limit is intentionally generous for real users.
export const rateLimit = (options: { windowMs: number; max: number }) => {
  const buckets = new Map<string, Bucket>();
  return (req: Request, _res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = `${req.ip}:${req.baseUrl}${req.path}`;
    const bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }
    bucket.count += 1;
    if (bucket.count > options.max) {
      next(new AppError({
        statusCode: 429,
        code: "RATE_LIMITED",
        message: "Too many attempts. Please wait a few minutes and try again.",
      }));
      return;
    }
    next();
  };
};
