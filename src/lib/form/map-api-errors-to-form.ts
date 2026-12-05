import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "@/lib/api/errors";

/**
 * Extracts a human-readable submission error message from an unknown error.
 */
export const extractFormSubmissionError = (error: unknown): string | null => {
  if (!error) return null;

  if (typeof error === "string") {
    return error;
  }

  if (error instanceof ApiError) {
    return error.message || "Request failed";
  }

  if (error instanceof Error) {
    return error.message || "An unexpected error occurred";
  }

  if (
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }

  return "An unexpected error occurred";
};

/**
 * Maps field-level validation errors from an ApiError onto React Hook Form
 * fields and returns a top-level message for display.
 */
export const applyApiErrorsToForm = <TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
): string | null => {
  if (!error) return null;

  if (error instanceof ApiError && error.errors) {
    for (const [fieldPath, messages] of Object.entries(error.errors)) {
      const firstMessage = messages?.[0];
      if (!firstMessage) continue;

      setError(fieldPath as Path<TFieldValues>, {
        type: "server",
        message: firstMessage,
      });
    }
  } else if (
    typeof error === "object" &&
    "errors" in error &&
    error.errors &&
    typeof error.errors === "object"
  ) {
    for (const [fieldPath, messages] of Object.entries(
      error.errors as Record<string, string[] | string>,
    )) {
      const firstMessage = Array.isArray(messages) ? messages[0] : messages;
      if (!firstMessage) continue;

      setError(fieldPath as Path<TFieldValues>, {
        type: "server",
        message: firstMessage,
      });
    }
  }

  return extractFormSubmissionError(error);
};
