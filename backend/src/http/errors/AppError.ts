import type { ErrorMap } from "../response/envelope.js";

type AppErrorInput = {
  statusCode: number;
  code: string;
  message: string;
  errors?: ErrorMap | null;
};

// Typed application error so controllers/services can throw business failures
// and the central error handler can convert them into the standard envelope.
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly errors: ErrorMap | null;

  constructor(input: AppErrorInput) {
    super(input.message);
    this.name = "AppError";
    this.statusCode = input.statusCode;
    this.code = input.code;
    this.errors = input.errors ?? null;
  }
}
