/**
 * Minimal JSON client for the IRVAA backend.
 *
 * The site is a static export, so the browser calls the backend directly and
 * the backend must allow the site's origin (CORS). The address is fixed at build time.
 */

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.irvaa.in").replace(/\/+$/, "");

export type FieldErrorMap = Record<string, string>;

export class ApiError extends Error {
  readonly status: number;
  /** Per-field messages from a validation response, keyed by payload field. */
  readonly fieldErrors: FieldErrorMap;

  constructor(message: string, status: number, fieldErrors: FieldErrorMap = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";

type ErrorBody = {
  message?: unknown;
  error?: unknown;
  errors?: unknown;
};

/** Accepts `{ errors: { field: msg } }` or `{ errors: [{ field|path|param, message|msg }] }`. */
function readFieldErrors(errors: unknown): FieldErrorMap {
  const result: FieldErrorMap = {};
  if (Array.isArray(errors)) {
    for (const item of errors) {
      if (!item || typeof item !== "object") continue;
      const { field, path, param, message, msg } = item as Record<string, unknown>;
      const key = [field, path, param].find((value) => typeof value === "string") as string | undefined;
      const text = [message, msg].find((value) => typeof value === "string") as string | undefined;
      if (key && text) result[key] = text;
    }
  } else if (errors && typeof errors === "object") {
    for (const [key, value] of Object.entries(errors)) {
      const text = Array.isArray(value) ? value[0] : value;
      if (typeof text === "string") result[key] = text;
    }
  }
  return result;
}

async function toApiError(response: Response): Promise<ApiError> {
  let body: ErrorBody | undefined;
  try {
    body = (await response.json()) as ErrorBody;
  } catch {
    // Non-JSON error page (e.g. a proxy or 404 HTML) — fall through to a generic message.
  }
  const message = [body?.message, body?.error].find((value) => typeof value === "string" && value.trim()) as string | undefined;
  return new ApiError(message ?? FALLBACK_MESSAGE, response.status, readFieldErrors(body?.errors));
}

type RequestOptions = Omit<RequestInit, "body"> & { body?: unknown };

export async function apiRequest<T>(path: string, { body, headers, ...init }: RequestOptions = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: { Accept: "application/json", ...(body !== undefined && { "Content-Type": "application/json" }), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("We couldn't reach the server. Check your connection and try again.", 0);
  }

  if (!response.ok) throw await toApiError(response);
  if (response.status === 204) return undefined as T;

  return (await response.json()) as T;
}
