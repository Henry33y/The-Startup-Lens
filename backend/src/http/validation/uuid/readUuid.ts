import { AppError } from "../../errors/AppError.js";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const rejectUuid = (field: string): never => {
  throw new AppError({
    statusCode: 400,
    code: "VALIDATION_ERROR",
    message: "Validation failed",
    errors: { [field]: ["Must be a valid UUID"] },
  });
};

export const readUuid = (value: unknown, field: string): string => {
  if (typeof value !== "string" || !UUID_PATTERN.test(value)) {
    return rejectUuid(field);
  }

  return value;
};

export const readOptionalUuid = (
  value: unknown,
  field: string,
): string | undefined => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  return readUuid(value, field);
};
