import { AppError } from "../errors/AppError.js";

const addFieldError = (field: string, message: string): never => {
  throw new AppError({
    statusCode: 400,
    code: "VALIDATION_ERROR",
    message: "Validation failed",
    errors: { [field]: [message] },
  });
};

export const readRequiredString = (
  body: Record<string, unknown>,
  field: string,
): string => {
  const value = body[field];

  if (typeof value !== "string" || value.trim().length === 0) {
    return addFieldError(field, "This field is required");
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
    return addFieldError(field, "Must be a string");
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};
