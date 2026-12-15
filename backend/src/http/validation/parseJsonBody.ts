import { AppError } from "../errors/AppError.js";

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
