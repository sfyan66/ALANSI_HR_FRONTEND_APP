import type { CrudSorting } from "@refinedev/core";

export const mapSorting = (sorters?: CrudSorting) => {
  if (!sorters?.length) return {};

  return {
    _sort: sorters.map(({ field }) => field).join(","),
    _order: sorters.map(({ order }) => order).join(","),
  };
};
