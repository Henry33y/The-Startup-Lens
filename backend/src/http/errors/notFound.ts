import { AppError } from "./AppError.js";

export const notFound = (message: string): AppError => {
  return new AppError({
    statusCode: 404,
    code: "NOT_FOUND",
    message,
  });
};
