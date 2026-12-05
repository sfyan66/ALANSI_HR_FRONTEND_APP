import type { BaseRecord } from "@refinedev/core";

/**
 * Resolves a stable string row identifier using the resource primaryKey,
 * falling back to `row.id` or the row index.
 */
export const getResourceRowId = <T extends BaseRecord>(
  row: T,
  index: number,
  primaryKey?: keyof T & string,
): string => {
  const keyValue = primaryKey ? row[primaryKey] : undefined;

  if (keyValue !== undefined && keyValue !== null && keyValue !== "") {
    return String(keyValue);
  }

  if (row.id !== undefined && row.id !== null && row.id !== "") {
    return String(row.id);
  }

  return String(index);
};
