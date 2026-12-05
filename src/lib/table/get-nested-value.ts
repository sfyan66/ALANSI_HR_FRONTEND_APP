/**
 * Safely resolves a dot-delimited property path (e.g. "department.name")
 * from an arbitrary record without throwing on null or undefined segments.
 */
export const getNestedValue = (record: unknown, path: string): unknown => {
  if (!path) return undefined;

  const segments = path.split(".").filter(Boolean);
  let current: unknown = record;

  for (const segment of segments) {
    if (current === null || current === undefined) {
      return undefined;
    }

    if (Array.isArray(current)) {
      const index = Number(segment);
      if (!Number.isInteger(index) || index < 0 || index >= current.length) {
        return undefined;
      }
      current = current[index];
      continue;
    }

    if (typeof current !== "object") {
      return undefined;
    }

    current = (current as Record<string, unknown>)[segment];
  }

  return current;
};
