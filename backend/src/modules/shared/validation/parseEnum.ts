import { AppError } from "../../../http/errors/AppError.js";

export const parseEnum = <T extends string>(
  value: unknown,
  values: readonly T[],
  field: string,
): T | undefined => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  if (typeof value !== "string" || !values.includes(value as T)) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: [`Must be one of: ${values.join(", ")}`] },
    });
  }

  return value as T;
};
