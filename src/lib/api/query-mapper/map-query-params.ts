import type { CrudFilters, CrudSorting, Pagination } from "@refinedev/core";
import { mapPagination } from "./map-pagination";
import { mapSorting } from "./map-sorting";
import { mapFilters } from "./map-filters";

export const mapQueryParams = ({
  pagination,
  sorters,
  filters,
}: {
  pagination?: Pagination;
  sorters?: CrudSorting;
  filters?: CrudFilters;
}) => ({
  ...mapPagination(pagination),
  ...mapSorting(sorters),
  ...mapFilters(filters),
});
