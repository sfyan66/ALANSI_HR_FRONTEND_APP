import type { CrudSort } from "@refinedev/core";
import type { SortingState } from "@tanstack/react-table";

/**
 * Converts Refine CrudSort[] into TanStack Table SortingState.
 */
export const mapCrudSortingToTable = (sorters: CrudSort[]): SortingState => {
  return sorters.map((sorter) => ({
    id: sorter.field,
    desc: sorter.order === "desc",
  }));
};
