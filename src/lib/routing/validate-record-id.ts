import { resourceNavMeta } from "@/config/resources";
import type { ResourceConfig } from "@/types/resource";

export type RecordIdValidationResult =
  | { valid: true; id: string }
  | { valid: false; reason: string };

const INVALID_LITERALS = new Set(["undefined", "null", "nan"]);
const CONTROL_CHAR_REGEX = /[\u0000-\u001f\u007f]/;
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NUMERIC_ID_REGEX = /^\d+$/;

/**
 * Validates a dynamic `[id]` route segment before issuing detail/edit API requests.
 */
export const validateRecordId = (
  rawId: string,
  resource: ResourceConfig,
): RecordIdValidationResult => {
  let decodedId: string;

  try {
    decodedId = decodeURIComponent(rawId);
  } catch {
    return {
      valid: false,
      reason: "The record identifier contains malformed URL encoding.",
    };
  }

  const trimmed = decodedId.trim();

  if (!trimmed || INVALID_LITERALS.has(trimmed.toLowerCase())) {
    return {
      valid: false,
      reason: "The record identifier is missing or empty.",
    };
  }

  if (
    CONTROL_CHAR_REGEX.test(trimmed) ||
    trimmed.includes("/") ||
    trimmed.includes("\\")
  ) {
    return {
      valid: false,
      reason: "The record identifier contains unsupported characters.",
    };
  }

  const idType =
    resource.idType ?? resourceNavMeta[resource.name]?.idType ?? "string";

  if (idType === "number" && !NUMERIC_ID_REGEX.test(trimmed)) {
    return {
      valid: false,
      reason: `${resource.label} requires a numeric record ID.`,
    };
  }

  if (idType === "uuid" && !UUID_REGEX.test(trimmed)) {
    return {
      valid: false,
      reason: `${resource.label} requires a valid UUID record ID.`,
    };
  }

  return { valid: true, id: trimmed };
};
