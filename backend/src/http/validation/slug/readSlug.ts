import { AppError } from "../../errors/AppError.js";

const URL_SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function readSlug(value: unknown, field: string, required: true): string;
export function readSlug(
  value: unknown,
  field: string,
  required?: false,
): string | undefined;
export function readSlug(
  value: unknown,
  field: string,
  required = false,
): string | undefined {
  if (value === undefined || value === null || value === "") {
    if (required) {
      throw new AppError({
        statusCode: 400,
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        errors: { [field]: ["This field is required"] },
      });
    }

    return undefined;
  }

  if (typeof value !== "string" || !URL_SAFE_SLUG.test(value.trim())) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be lowercase letters, numbers, and single hyphens"] },
    });
  }

  return value.trim();
}
