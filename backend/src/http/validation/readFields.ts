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

// Partial updates need to tell omitted fields apart from explicit clears:
// undefined means keep the stored value, null means clear it. Using the own
// property check avoids treating inherited prototype fields as client input.
export const hasProvidedField = (
  body: Record<string, unknown>,
  field: string,
): boolean => {
  return Object.prototype.hasOwnProperty.call(body, field) && body[field] !== undefined;
};

export const readClearableString = (
  body: Record<string, unknown>,
  field: string,
): string | null | undefined => {
  if (!hasProvidedField(body, field)) {
    return undefined;
  }

  const value = body[field];
  if (value === null) {
    return null;
  }

  if (typeof value !== "string") {
    return addFieldError(field, "Must be a string");
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};
