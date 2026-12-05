import type { BaseRecord } from "@refinedev/core";
import type { FilterFn } from "@tanstack/react-table";
import type { ResourceColumnConfig } from "@/types/resource";

/**
 * Creates a client-side TanStack Table FilterFn tailored to a column's filterType/type.
 */
export const createColumnFilterFn = <T extends BaseRecord>(
  column: ResourceColumnConfig<T>,
): FilterFn<T> => {
  return (row, columnId, filterValue) => {
    if (
      filterValue === undefined ||
      filterValue === null ||
      filterValue === ""
    ) {
      return true;
    }

    const cellValue = row.getValue(columnId);
    const filterType =
      column.filterType ??
      (column.type === "boolean"
        ? "boolean"
        : column.type === "select"
          ? "select"
          : column.type === "date"
            ? "date"
            : "text");

    if (filterType === "boolean") {
      return String(Boolean(cellValue)) === String(filterValue);
    }

    if (filterType === "select") {
      return String(cellValue ?? "") === String(filterValue);
    }

    if (filterType === "date") {
      return String(cellValue ?? "").startsWith(String(filterValue));
    }

    return String(cellValue ?? "")
      .toLowerCase()
      .includes(String(filterValue).toLowerCase());
  };
};
