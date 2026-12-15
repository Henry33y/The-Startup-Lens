import type { NextFunction, Request, Response } from "express";
import { notFound } from "../errors/notFound.js";

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction): void => {
  next(notFound(`Route not found: ${req.method} ${req.path}`));
};
