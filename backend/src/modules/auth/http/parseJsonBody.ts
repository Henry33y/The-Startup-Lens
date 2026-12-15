import { AppError } from "../../../http/errors/AppError.js";

export const parseJsonObject = (value: unknown): Record<string, unknown> => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new AppError({
      statusCode: 400,
      code: "INVALID_JSON_BODY",
      message: "Request body must be a JSON object",
    });
  }

  return value as Record<string, unknown>;
};

export const readRequiredString = (
  body: Record<string, unknown>,
  field: string,
): string => {
  const value = body[field];

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["This field is required"] },
    });
  }

  return value.trim();
};

export const readOptionalString = (
  body: Record<string, unknown>,
  field: string,
): string | undefined => {
  const value = body[field];
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== "string") {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be a string"] },
    });
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};
