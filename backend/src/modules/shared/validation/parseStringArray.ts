import { AppError } from "../../../http/errors/AppError.js";

export const parseStringArray = (
  value: unknown,
  field: string,
  required = false,
): string[] | undefined => {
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

  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["Must be an array of strings"] },
    });
  }

  return value.map((item) => item.trim()).filter((item) => item.length > 0);
};
