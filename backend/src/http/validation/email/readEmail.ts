import { AppError } from "../../errors/AppError.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Email normalization belongs at the boundary so every downstream layer compares
// the same lowercase value. Duplicate rows in Postgres are keyed on that form.
export const readEmail = (
  body: Record<string, unknown>,
  field = "email",
): string => {
  const value = body[field];

  if (typeof value !== "string" || EMAIL_PATTERN.test(value.trim()) === false) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be a valid email address"] },
    });
  }

  return value.trim().toLowerCase();
};
