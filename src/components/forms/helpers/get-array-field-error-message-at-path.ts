export const getErrorMessageAtPath = (
  errors: Record<string, unknown>,
  path: string,
): string | undefined => {
  const keys = path.split(".").filter(Boolean);
  let current: unknown = errors;

  for (const key of keys) {
    if (
      current === null ||
      current === undefined ||
      typeof current !== "object"
    ) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }

  if (
    current &&
    typeof current === "object" &&
    "message" in current &&
    typeof (current as { message?: unknown }).message === "string"
  ) {
    return (current as { message: string }).message;
  }

  // RHF stores root array errors under `.root` in some versions.
  if (
    current &&
    typeof current === "object" &&
    "root" in current &&
    (current as { root?: { message?: unknown } }).root?.message
  ) {
    return String((current as { root: { message: unknown } }).root.message);
  }

  return undefined;
};
