import type { BaseRecord, CrudFilter, LogicalFilter } from "@refinedev/core";
import type { ColumnFiltersState } from "@tanstack/react-table";
import type { ResourceColumnConfig } from "@/types/resource";

const resolveFilterOperator = <T extends BaseRecord>(
  column: ResourceColumnConfig<T> | undefined,
): LogicalFilter["operator"] => {
  const filterType =
    column?.filterType ??
    (column?.type === "boolean"
      ? "boolean"
      : column?.type === "select"
        ? "select"
        : column?.type === "date"
          ? "date"
          : "text");

  if (filterType === "boolean" || filterType === "select" || filterType === "date") {
    return "eq";
  }

  return "contains";
};

/**
 * Converts TanStack Table column filters and optional global search text
 * into Refine CrudFilter[] compatible with the Remult query mapper.
 */
export const mapTableFiltersToCrud = <T extends BaseRecord = BaseRecord>({
  columnFilters,
  globalFilter,
  globalSearchField,
  columns,
}: {
  columnFilters: ColumnFiltersState;
  globalFilter?: string;
  globalSearchField?: string;
  columns: ResourceColumnConfig<T>[];
}): CrudFilter[] => {
  const crudFilters: CrudFilter[] = [];
  const columnMap = new Map<string, ResourceColumnConfig<T>>();

  for (const column of columns) {
    const key = column.id ?? column.accessorKey;
    if (key) {
      columnMap.set(key, column);
    }
  }

  for (const filter of columnFilters) {
    if (
      filter.value === undefined ||
      filter.value === null ||
      filter.value === ""
    ) {
      continue;
    }

    const column = columnMap.get(filter.id);
    const field = column?.accessorKey ?? filter.id;
    const operator = resolveFilterOperator(column);

    crudFilters.push({
      field,
      operator,
      value: filter.value,
    });
  }

  const trimmedSearch = globalFilter?.trim();
  if (trimmedSearch && globalSearchField) {
    const hasColumnFilterForSearchField = crudFilters.some(
      (item) => "field" in item && item.field === globalSearchField,
    );

    if (!hasColumnFilterForSearchField) {
      crudFilters.push({
        field: globalSearchField,
        operator: "contains",
        value: trimmedSearch,
      });
    }
  }

  return crudFilters;
};
