"use client";

import {
  type BaseRecord,
  type CrudFilter,
  type CrudSort,
  type HttpError,
  useTable,
} from "@refinedev/core";
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { useCallback, useMemo } from "react";
import { resolveResourceColumns } from "@/lib/table/resolve-resource-columns";
import type { ResourceColumnConfig, ResourceConfig } from "@/types/resource";
import { mapCrudFiltersToTable } from "../helpers/map-crud-filters-to-table";
import { mapCrudSortingToTable } from "../helpers/map-crud-sorting-to-table";
import { mapTableFiltersToCrud } from "../helpers/map-table-filters-to-crud";
import { mapTableSortingToCrud } from "../helpers/map-table-sorting-to-crud";
import { resolveGlobalSearchField } from "../helpers/resolve-global-search-field";
import { resolveRecordId } from "../helpers/resolve-record-id";
import { useResourceDelete } from "./use-resource-delete";

type UseResourceListOptions<T extends BaseRecord = BaseRecord> = {
  resource?: ResourceConfig<T>;
  columns?: ResourceColumnConfig<T>[];
  globalSearchField?: string;
  permanentFilters?: CrudFilter[];
  initialSorters?: CrudSort[];
  syncWithLocation?: boolean;
  pageSize?: number;
  onDeleteSuccess?: (row: T) => void;
  onDeleteError?: (error: unknown, row: T) => void;
};

export const useResourceList = <T extends BaseRecord = BaseRecord>({
  resource,
  columns: overrideColumns,
  globalSearchField: explicitGlobalSearchField,
  permanentFilters,
  initialSorters,
  syncWithLocation = false,
  pageSize: initialPageSize = 10,
  onDeleteSuccess,
  onDeleteError,
}: UseResourceListOptions<T>) => {
  const resolvedColumns = useMemo(
    () =>
      resource ? resolveResourceColumns(resource, overrideColumns) : [],
    [resource, overrideColumns],
  );

  const globalSearchField = useMemo(
    () =>
      resource
        ? resolveGlobalSearchField(
            resource,
            overrideColumns,
            explicitGlobalSearchField,
          )
        : undefined,
    [resource, overrideColumns, explicitGlobalSearchField],
  );

  const {
    result,
    tableQuery,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    sorters,
    setSorters,
    filters,
    setFilters,
  } = useTable<T, HttpError>({
    resource: resource?.name,
    pagination: {
      currentPage: 1,
      pageSize: initialPageSize,
      mode: "server",
    },
    sorters: {
      initial: initialSorters,
      mode: "server",
    },
    filters: {
      permanent: permanentFilters,
      mode: "server",
      defaultBehavior: "replace",
    },
    syncWithLocation,
    errorNotification: false,
    queryOptions: {
      enabled: Boolean(resource),
    },
  });

  const { deleteRecord, isDeleting } = useResourceDelete<T>({
    resource,
    onSuccess: async () => {
      await tableQuery.refetch();
    },
  });

  const pagination = useMemo<PaginationState>(
    () => ({
      pageIndex: Math.max(0, currentPage - 1),
      pageSize,
    }),
    [currentPage, pageSize],
  );

  const sorting = useMemo<SortingState>(
    () => mapCrudSortingToTable(sorters),
    [sorters],
  );

  const { columnFilters, globalFilter } = useMemo(
    () => mapCrudFiltersToTable(filters, globalSearchField),
    [filters, globalSearchField],
  );

  const handlePaginationChange = useCallback(
    (next: PaginationState) => {
      if (next.pageSize !== pageSize) {
        setPageSize(next.pageSize);
        setCurrentPage(1);
        return;
      }

      setCurrentPage(next.pageIndex + 1);
    },
    [pageSize, setPageSize, setCurrentPage],
  );

  const handleSortingChange = useCallback(
    (next: SortingState) => {
      setSorters(mapTableSortingToCrud(next));
      setCurrentPage(1);
    },
    [setSorters, setCurrentPage],
  );

  const handleColumnFiltersChange = useCallback(
    (nextColumnFilters: ColumnFiltersState) => {
      const nextFilters = mapTableFiltersToCrud({
        columnFilters: nextColumnFilters,
        globalFilter,
        globalSearchField,
        columns: resolvedColumns,
      });
      setFilters(nextFilters, "replace");
      setCurrentPage(1);
    },
    [globalFilter, globalSearchField, resolvedColumns, setFilters, setCurrentPage],
  );

  const handleGlobalFilterChange = useCallback(
    (nextGlobalFilter: string) => {
      const nextFilters = mapTableFiltersToCrud({
        columnFilters,
        globalFilter: nextGlobalFilter,
        globalSearchField,
        columns: resolvedColumns,
      });
      setFilters(nextFilters, "replace");
      setCurrentPage(1);
    },
    [
      columnFilters,
      globalSearchField,
      resolvedColumns,
      setFilters,
      setCurrentPage,
    ],
  );

  const handleDeleteRow = useCallback(
    async (row: T) => {
      if (!resource) return;

      const id = resolveRecordId(row, resource.primaryKey);
      if (id === undefined) {
        throw new Error(
          `Record is missing primary key "${resource.primaryKey}"`,
        );
      }

      try {
        await deleteRecord(id);
        onDeleteSuccess?.(row);
      } catch (error) {
        onDeleteError?.(error, row);
        throw error;
      }
    },
    [resource, deleteRecord, onDeleteSuccess, onDeleteError],
  );

  return {
    data: result.data,
    total: result.total,
    isLoading: tableQuery.isLoading,
    isFetching: tableQuery.isFetching || isDeleting,
    isError: tableQuery.isError,
    error: tableQuery.error,
    refetch: tableQuery.refetch,
    globalSearchField,
    pagination,
    onPaginationChange: handlePaginationChange,
    sorting,
    onSortingChange: handleSortingChange,
    columnFilters,
    onColumnFiltersChange: handleColumnFiltersChange,
    globalFilter,
    onGlobalFilterChange: handleGlobalFilterChange,
    onDeleteRow: handleDeleteRow,
  };
};
