"use client";

import type { BaseRecord } from "@refinedev/core";
import { Badge } from "@/components/ui/badge";
import { formatCellText } from "@/lib/table/format-cell-text";
import type {
  ColumnBadgeVariant,
  ResourceColumnConfig,
} from "@/types/resource";

type FormattedCellProps<T extends BaseRecord = BaseRecord> = {
  value: unknown;
  row: T;
  column: ResourceColumnConfig<T>;
};

const resolveBadgeVariant = (
  value: unknown,
  column: ResourceColumnConfig<BaseRecord>,
): ColumnBadgeVariant => {
  const formatOptions =
    typeof column.format === "object" ? column.format : undefined;
  const customVariant = formatOptions?.badgeVariants?.[String(value)];

  if (customVariant) {
    return customVariant;
  }

  if (column.type === "boolean" || formatOptions?.type === "boolean") {
    return value ? "default" : "secondary";
  }

  return "secondary";
};

export const FormattedCell = <T extends BaseRecord = BaseRecord>({
  value,
  row,
  column,
}: FormattedCellProps<T>) => {
  if (column.cell) {
    return <>{column.cell({ value, row, column })}</>;
  }

  if (value === null || value === undefined || value === "") {
    return <span className="text-muted-foreground">—</span>;
  }

  const formatOptions =
    typeof column.format === "object" ? column.format : undefined;
  const formatType = formatOptions?.type ?? column.type ?? "text";

  if (formatType === "multi-select" && Array.isArray(value)) {
    if (value.length === 0) {
      return <span className="text-muted-foreground">—</span>;
    }

    return (
      <div className="flex flex-wrap gap-1">
        {value.map((item) => {
          const match = column.options?.find(
            (opt) => String(opt.value) === String(item),
          );
          return (
            <Badge key={String(item)} variant="secondary">
              {match ? match.label : String(item)}
            </Badge>
          );
        })}
      </div>
    );
  }

  const text = formatCellText(value, row, column);

  if (
    formatType === "boolean" ||
    formatType === "select" ||
    formatType === "enum" ||
    formatType === "badge"
  ) {
    const variant = resolveBadgeVariant(
      value,
      column as unknown as ResourceColumnConfig<BaseRecord>,
    );
    return <Badge variant={variant}>{text}</Badge>;
  }

  return <span>{text}</span>;
};
