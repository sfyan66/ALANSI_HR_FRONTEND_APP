import type { BaseKey, BaseRecord } from "@refinedev/core";

/**
 * Extracts a record identifier using the resource's configured primaryKey
 * with a fallback to `record.id`.
 */
export const resolveRecordId = <T extends BaseRecord = BaseRecord>(
  record: T | undefined,
  primaryKey: keyof T & string,
): BaseKey | undefined => {
  if (!record) return undefined;

  const rawValue = record[primaryKey] ?? record.id;
  if (typeof rawValue === "string" || typeof rawValue === "number") {
    return rawValue;
  }

  return undefined;
};
