import axios from "axios";

export type ApiFieldErrors = Record<string, string>;

export function getApiErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Cannot reach the server. Check your connection and try again.";
    }

    const data: unknown = error.response.data;

    if (typeof data === "string" && data.trim()) {
      return data;
    }

    if (data && typeof data === "object") {
      const payload = data as Record<string, unknown>;

      for (const key of ["detail", "message", "error", "title"] as const) {
        const value = payload[key];

        if (typeof value === "string" && value.trim()) {
          return value;
        }
      }
    }

    return fallback;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

/**
 * The API answers a failed validation with
 * `{ "message": "Validation failed", "errors": { "name": "Name is required" } }`.
 * The generic message alone tells the user nothing, so the per-field entries
 * are extracted here and pushed back into react-hook-form.
 */
export function getApiFieldErrors(error: unknown): ApiFieldErrors {
  if (!axios.isAxiosError(error)) {
    return {};
  }

  const data: unknown = error.response?.data;

  if (!data || typeof data !== "object") {
    return {};
  }

  const rawErrors = (data as Record<string, unknown>).errors;

  if (!rawErrors || typeof rawErrors !== "object") {
    return {};
  }

  const fieldErrors: ApiFieldErrors = {};

  for (const [field, message] of Object.entries(
    rawErrors as Record<string, unknown>,
  )) {
    if (typeof message === "string" && message.trim()) {
      fieldErrors[field] = message;
    }
  }

  return fieldErrors;
}
