import type { CrudSort } from "@refinedev/core";
import type { SortingState } from "@tanstack/react-table";

/**
 * Converts TanStack Table sorting state into Refine CrudSort[].
 */
export const mapTableSortingToCrud = (sorting: SortingState): CrudSort[] => {
  return sorting.map((item) => ({
    field: item.id,
    order: item.desc ? "desc" : "asc",
  }));
};
