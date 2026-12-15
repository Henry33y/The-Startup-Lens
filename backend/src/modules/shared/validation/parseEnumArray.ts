import { AppError } from "../../../http/errors/AppError.js";

export const parseEnumArray = <T extends string>(
  value: unknown,
  allowed: readonly T[],
  field: string,
  required = false,
): T[] | undefined => {
  if (value === undefined || value === null) {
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

  if (!Array.isArray(value)) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be an array"] },
    });
  }

  const invalid = value.some((item) => typeof item !== "string" || !allowed.includes(item as T));
  if (invalid) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: [`Must contain only: ${allowed.join(", ")}`] },
    });
  }

  return value as T[];
};
