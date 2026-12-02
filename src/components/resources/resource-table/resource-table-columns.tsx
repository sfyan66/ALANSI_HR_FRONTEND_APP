import type { ColumnDef } from "@tanstack/react-table";
import type { BaseRecord } from "@refinedev/core";
import type { ResourceConfig } from "@/types/resource";

export const buildResourceColumns = (
  resource: ResourceConfig,
): ColumnDef<BaseRecord>[] => {
  return resource.fields
    .filter((field) => field.list)
    .map((field) => ({
      accessorKey: field.name,
      id: field.name,
      header: field.label,
      enableSorting: field.sortable ?? false,

      cell: ({ getValue }) => {
        const value = getValue();

        if (value == null) return "-";

        if (field.type === "boolean") {
          return value ? "Yes" : "No";
        }

        if (field.type === "select") {
          return (
            field.options?.find((option) => option.value === value)?.label ??
            String(value)
          );
        }

        return String(value);
      },
    }));
};
