import type { BaseRecord } from "@refinedev/core";
import type { ColumnDef } from "@tanstack/react-table";
import type { ResourceTableColumnMeta } from "@/components/tables/types/table.types";
import type { ResourceColumnConfig } from "@/types/resource";
import { createColumnFilterFn } from "./create-column-filter-fn";
import { getNestedValue } from "./get-nested-value";

type BuildTanStackColumnsParams<T extends BaseRecord> = {
  columns: ResourceColumnConfig<T>[];
  enableRowSelection: boolean;
  hasActionsColumn: boolean;
};

/**
 * Builds data-only TanStack Table ColumnDef[] with nested accessor functions
 * and metadata (without embedding JSX).
 */
export const buildTanStackColumns = <T extends BaseRecord>({
  columns,
  enableRowSelection,
  hasActionsColumn,
}: BuildTanStackColumnsParams<T>): ColumnDef<T>[] => {
  const defs: ColumnDef<T>[] = [];

  if (enableRowSelection) {
    defs.push({
      id: "__select__",
      enableSorting: false,
      enableHiding: false,
      enableColumnFilter: false,
      enableGlobalFilter: false,
      meta: { kind: "select" } satisfies ResourceTableColumnMeta<T>,
    });
  }

  columns.forEach((column, index) => {
    const columnId = column.id ?? column.accessorKey ?? `column_${index}`;
    const accessorPath = column.accessorKey ?? columnId;

    defs.push({
      id: columnId,
      accessorFn: (row) =>
        column.accessorFn
          ? column.accessorFn(row)
          : getNestedValue(row, accessorPath),
      enableSorting: Boolean(column.sortable),
      enableHiding: column.enableHiding ?? true,
      enableColumnFilter: Boolean(column.filterable),
      enableGlobalFilter: column.searchable ?? true,
      filterFn: createColumnFilterFn(column),
      meta: {
        kind: "data",
        columnConfig: column,
      } satisfies ResourceTableColumnMeta<T>,
    });
  });

  if (hasActionsColumn) {
    defs.push({
      id: "__actions__",
      enableSorting: false,
      enableHiding: false,
      enableColumnFilter: false,
      enableGlobalFilter: false,
      meta: { kind: "actions" } satisfies ResourceTableColumnMeta<T>,
    });
  }

  return defs;
};
