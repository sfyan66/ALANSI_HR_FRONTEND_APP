import type { BaseRecord } from "@refinedev/core";
import type {
  ColumnFormatOptions,
  ResourceColumnConfig,
  ResourceFieldOption,
} from "@/types/resource";

const formatDateValue = (
  value: unknown,
  locale: string | undefined,
  includeTime: boolean,
): string => {
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    ...(includeTime ? { timeStyle: "short" } : {}),
  }).format(date);
};

const formatNumericValue = (
  value: unknown,
  options?: ColumnFormatOptions,
): string => {
  const numeric = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(numeric)) {
    return String(value);
  }

  if (options?.type === "currency") {
    return new Intl.NumberFormat(options.locale, {
      style: "currency",
      currency: options.currency ?? "USD",
      minimumFractionDigits: options.decimals,
      maximumFractionDigits: options.decimals,
    }).format(numeric);
  }

  return new Intl.NumberFormat(options?.locale, {
    minimumFractionDigits: options?.decimals,
    maximumFractionDigits: options?.decimals,
  }).format(numeric);
};

const resolveOptionLabel = (
  value: unknown,
  options?: ResourceFieldOption[],
): string => {
  const match = options?.find(
    (option) => String(option.value) === String(value),
  );
  return match ? match.label : String(value);
};

/**
 * Formats a table cell value as plain text according to column format options
 * or inferred field type.
 */
export const formatCellText = <T extends BaseRecord>(
  value: unknown,
  row: T,
  column: ResourceColumnConfig<T>,
): string => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  if (typeof column.format === "function") {
    return column.format(value, row);
  }

  const formatOptions =
    typeof column.format === "object" ? column.format : undefined;
  const formatType = formatOptions?.type ?? column.type ?? "text";

  if (formatType === "boolean") {
    const isTruthy = Boolean(value);
    return isTruthy
      ? (formatOptions?.trueLabel ?? "Yes")
      : (formatOptions?.falseLabel ?? "No");
  }

  if (formatType === "date") {
    return formatDateValue(value, formatOptions?.locale, false);
  }

  if (formatType === "datetime") {
    return formatDateValue(value, formatOptions?.locale, true);
  }

  if (formatType === "number" || formatType === "currency") {
    return formatNumericValue(value, formatOptions);
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => resolveOptionLabel(item, column.options))
      .join(", ");
  }

  if (
    formatType === "select" ||
    formatType === "enum" ||
    formatType === "badge"
  ) {
    return resolveOptionLabel(value, column.options);
  }

  return String(value);
};
