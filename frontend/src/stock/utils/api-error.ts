import axios from "axios";

export type ApiFieldErrors = Record<string, string>;

export function getApiErrorMessage(error: unknown, fallback: string): string {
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

export function getApiFieldErrors(error: unknown): ApiFieldErrors {
  if (!axios.isAxiosError(error) || error.response?.status !== 400) {
    return {};
  }

  const data: unknown = error.response?.data;

  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    "message" in data ||
    "error" in data
  ) {
    return {};
  }

  const entries = Object.entries(data);
  if (
    !entries.every(
      ([, message]) => typeof message === "string" && message.trim(),
    )
  ) {
    return {};
  }

  return Object.fromEntries(entries);
}
