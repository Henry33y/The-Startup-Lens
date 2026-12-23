const DEFAULT_API_URL = "http://localhost:4000/api";

export function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");
}

export interface ApiErrorPayload {
  status: "error";
  http_status: number;
  message: string;
  code: string;
  errors?: Record<string, string[]>;
  request_id?: string;
}

export interface ApiSuccessPayload<T> {
  status: "success";
  http_status: number;
  message: string;
  data: T;
  code: string;
  request_id?: string;
  meta?: { total?: number; limit?: number; page?: number };
}

export class ApiError extends Error {
  status: number;
  code: string;
  errors?: Record<string, string[]>;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = "ApiError";
    this.status = payload.http_status;
    this.code = payload.code;
    this.errors = payload.errors;
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${getApiBaseUrl()}${normalizedPath}`;

  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...init,
    headers,
    credentials: "include",
    cache: init.cache ?? "no-store",
  });

  const payload = (await response.json().catch(() => null)) as
    | ApiSuccessPayload<T>
    | ApiErrorPayload
    | null;

  if (!response.ok || !payload || payload.status === "error") {
    throw new ApiError(
      payload && payload.status === "error"
        ? payload
        : {
            status: "error",
            http_status: response.status,
            message: response.statusText || "Request failed",
            code: "REQUEST_FAILED",
          }
    );
  }

  return payload.data;
}
