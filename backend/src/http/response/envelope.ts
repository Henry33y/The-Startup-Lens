// Every API response uses this envelope so frontend and mobile clients can handle
// success, errors, tracing, and pagination the same way across endpoints.
export type ResponseStatus = "success" | "error";

export type ErrorMap = Record<string, string[]>;

export type ApiEnvelope<T> = {
  status: ResponseStatus;
  http_status: number;
  message: string;
  data: T | null;
  errors: ErrorMap | null;
  code: string;
  request_id: string;
  meta?: Record<string, unknown>;
};

type EnvelopeInput<T> = {
  httpStatus: number;
  message: string;
  data: T | null;
  code: string;
  requestId: string;
  errors?: ErrorMap | null;
  meta?: Record<string, unknown>;
};

export const successEnvelope = <T>(input: EnvelopeInput<T>): ApiEnvelope<T> => {
  return {
    status: "success",
    http_status: input.httpStatus,
    message: input.message,
    data: input.data,
    errors: null,
    code: input.code,
    request_id: input.requestId,
    ...(input.meta ? { meta: input.meta } : {}),
  };
};

export const errorEnvelope = <T>(input: EnvelopeInput<T>): ApiEnvelope<T> => {
  return {
    status: "error",
    http_status: input.httpStatus,
    message: input.message,
    data: null,
    errors: input.errors ?? null,
    code: input.code,
    request_id: input.requestId,
    ...(input.meta ? { meta: input.meta } : {}),
  };
};
