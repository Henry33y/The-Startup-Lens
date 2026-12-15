import type { NextFunction, Request, Response } from "express";
import { notImplemented } from "../errors/notImplemented.js";

// Placeholder handler for endpoints that are specified but not built yet.
// Keeping it as a factory avoids copy-pasting the same throw in every route file.
export const notImplementedRoute = (message: string) => {
  return (_req: Request, _res: Response, next: NextFunction): void => {
    next(notImplemented(message));
  };
};
