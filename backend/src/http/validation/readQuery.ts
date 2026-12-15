import type { Request } from "express";
import { AppError } from "../errors/AppError.js";

const DEFAULT_LIMIT = 24;
const MAX_LIMIT = 100;
const DEFAULT_PAGE = 1;
const MIN_POSITIVE_INT = 1;

export type Pagination = {
  limit: number;
  offset: number;
  page: number;
};

const readPositiveInt = (
  value: unknown,
  field: string,
  fallback: number,
  max?: number,
): number => {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < MIN_POSITIVE_INT) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be a positive integer"] },
    });
  }

  if (max !== undefined && parsed > max) {
    return max;
  }

  return parsed;
};

export const readQueryString = (req: Request, key: string): string | undefined => {
  const value = req.query[key];
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

export const readPagination = (req: Request): Pagination => {
  const limit = readPositiveInt(req.query.limit, "limit", DEFAULT_LIMIT, MAX_LIMIT);
  const page = Math.max(readPositiveInt(req.query.page, "page", DEFAULT_PAGE), DEFAULT_PAGE);

  // Offset is derived from page so clients don't have to coordinate two params.
  return {
    limit,
    page,
    offset: (page - 1) * limit,
  };
};

export const readQueryBoolean = (req: Request, key: string): boolean | undefined => {
  const value = req.query[key];
  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  return undefined;
};
