import type { CrudFilter } from "@refinedev/core";
import type { ColumnFiltersState } from "@tanstack/react-table";

/**
 * Maps Refine CrudFilter[] back into TanStack ColumnFiltersState and globalFilter.
 */
export const mapCrudFiltersToTable = (
  filters: CrudFilter[],
  globalSearchField?: string,
): { columnFilters: ColumnFiltersState; globalFilter: string } => {
  const columnFilters: ColumnFiltersState = [];
  let globalFilter = "";

  for (const filter of filters) {
    if (!("field" in filter)) {
      continue;
    }

    if (
      globalSearchField &&
      filter.field === globalSearchField &&
      filter.operator === "contains"
    ) {
      globalFilter = String(filter.value ?? "");
      continue;
    }

    columnFilters.push({
      id: filter.field,
      value: filter.value,
    });
  }

  return { columnFilters, globalFilter };
};
