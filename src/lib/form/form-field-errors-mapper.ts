import type { ErrorObject } from "ajv";
import type { FieldErrors, FieldError } from "react-hook-form";

export const ajvFieldErrorsMapper = (errors: ErrorObject[]): FieldErrors => {
  const result: Record<string, unknown> = {};

  for (const error of errors) {
    const path = error.instancePath
      .replace(/^\//, "")
      .replace(/~1/g, "/")
      .replace(/~0/g, "~")
      .replace(/\//g, ".");

    const fieldPath =
      path ||
      (error.keyword === "required"
        ? String(
            (error.params as { missingProperty?: string }).missingProperty ??
              "",
          )
        : "");

    if (!fieldPath) continue;

    const message =
      error.keyword === "errorMessage"
        ? error.message
        : (error.message ?? "Invalid value");

    const keys = fieldPath.split(".");
    let current = result;

    for (const key of keys.slice(0, -1)) {
      current[key] ??= {};
      current = current[key] as Record<string, unknown>;
    }

    const lastKey = keys[keys.length - 1];

    // Keep the first error for each field.
    if (!current[lastKey]) {
      current[lastKey] = {
        type: error.keyword,
        message,
      } satisfies FieldError;
    }
  }

  return result as FieldErrors;
};
