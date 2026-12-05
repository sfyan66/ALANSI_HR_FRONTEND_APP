import type { ErrorObject } from "ajv";
import type { FieldError, FieldErrors, FieldValues } from "react-hook-form";
import { defaultErrorMessages } from "@/constants/default-error-messages";

/**
 * Sets a FieldError at a dot-delimited path (including numeric array indices)
 * if no error is already recorded at that location.
 */
export const setNestedFieldError = (
  target: Record<string, unknown>,
  fieldPath: string,
  error: FieldError,
): void => {
  const keys = fieldPath.split(".").filter(Boolean);
  if (keys.length === 0) return;

  let current: Record<string, unknown> | unknown[] = target;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    const nextIsIndex = /^\d+$/.test(nextKey);

    if (Array.isArray(current)) {
      const index = Number(key);
      current[index] ??= nextIsIndex ? [] : {};
      current = current[index] as Record<string, unknown> | unknown[];
    } else {
      current[key] ??= nextIsIndex ? [] : {};
      current = current[key] as Record<string, unknown> | unknown[];
    }
  }

  const lastKey = keys[keys.length - 1];

  if (Array.isArray(current)) {
    const index = Number(lastKey);
    if (!current[index]) {
      current[index] = error;
    }
  } else if (!current[lastKey]) {
    current[lastKey] = error;
  }
};

const getErrorMessage = (error: ErrorObject): string => {
  if (error.keyword === "errorMessage" && error.message) {
    return error.message;
  }

  if (error.keyword === "required") {
    return defaultErrorMessages.requiredMessage;
  }

  if (error.keyword === "anyOf") {
    return defaultErrorMessages.enumMessage.type;
  }

  return error.message ?? defaultErrorMessages.defaultMessage;
};

/**
 * Maps AJV ErrorObject[] (including nested objects, arrays, and ajv-errors)
 * into React Hook Form FieldErrors.
 */
export const ajvFieldErrorsMapper = <
  TFieldValues extends FieldValues = FieldValues,
>(
  errors: ErrorObject[],
): FieldErrors<TFieldValues> => {
  const result: Record<string, unknown> = {};

  // Prioritize custom errorMessage entries over raw AJV sub-errors on the same path.
  const sortedErrors = [...errors].sort((a, b) => {
    const aScore = a.keyword === "errorMessage" ? 0 : a.keyword === "const" ? 2 : 1;
    const bScore = b.keyword === "errorMessage" ? 0 : b.keyword === "const" ? 2 : 1;
    return aScore - bScore;
  });

  for (const error of sortedErrors) {
    const path = error.instancePath
      .replace(/^\//, "")
      .replace(/~1/g, "/")
      .replace(/~0/g, "~")
      .replace(/\//g, ".");

    const missingProperty =
      error.keyword === "required"
        ? String(
            (error.params as { missingProperty?: string }).missingProperty ??
              "",
          )
        : "";

    const fieldPath =
      error.keyword === "required"
        ? path && missingProperty
          ? `${path}.${missingProperty}`
          : missingProperty || path
        : path || "root";

    if (!fieldPath) continue;

    setNestedFieldError(result, fieldPath, {
      type: error.keyword,
      message: getErrorMessage(error),
    });
  }

  return result as FieldErrors<TFieldValues>;
};
