import axios from "axios";

type ApiErrorResponse = {
  message?: string;
  error?: string;
  errors?: unknown;
};

function getValidationDetails(errors: unknown): string[] {
  if (!Array.isArray(errors)) return [];

  return errors.flatMap((entry: unknown) => {
    if (!entry || typeof entry !== "object") return [];
    const item = entry as { field?: unknown; message?: unknown };
    if (typeof item.message !== "string") return [];
    return [
      typeof item.field === "string" && item.field
        ? `${item.field}: ${item.message}`
        : item.message,
    ];
  });
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) {
      return "Cannot reach the API. Start the backend and confirm NEXT_PUBLIC_API_URL is set to the backend URL.";
    }

    const body = error.response.data;
    const details = getValidationDetails(body?.errors);
    if (details.length) return details.join(" · ");

    return body?.message || body?.error || fallback;
  }

  if (error instanceof Error && error.message.trim()) return error.message;
  return fallback;
}
