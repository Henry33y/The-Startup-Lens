import { AppError } from "./AppError.js";

// Used by route placeholders so unbuilt endpoints fail loudly with the standard
// envelope instead of silently returning HTML or a mismatched JSON shape.
export const notImplemented = (message: string): AppError => {
  return new AppError({
    statusCode: 501,
    code: "NOT_IMPLEMENTED",
    message,
  });
};
