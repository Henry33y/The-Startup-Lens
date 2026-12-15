import { AppError } from "../../../http/errors/AppError.js";
import type { StartupMetrics } from "../model/StartupMetrics.js";

export const parseMetrics = (
  value: unknown,
  field = "metrics",
): StartupMetrics | undefined => {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== "object" || Array.isArray(value)) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be an object of string values"] },
    });
  }

  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.some(([, entryValue]) => typeof entryValue !== "string")) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be an object of string values"] },
    });
  }

  return Object.fromEntries(entries) as StartupMetrics;
};
