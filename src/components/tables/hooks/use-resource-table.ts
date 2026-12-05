import type { BaseRecord } from "@refinedev/core";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type OnChangeFn,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { useCallback, useMemo, useState } from "react";
import { buildInitialColumnVisibility } from "@/lib/table/build-initial-column-visibility";
import { buildTanStackColumns } from "@/lib/table/build-tanstack-columns";
import { getResourceRowId } from "@/lib/table/get-row-id";
import { getSelectedRows } from "@/lib/table/get-selected-rows";
import { resolveResourceColumns } from "@/lib/table/resolve-resource-columns";
import type { UseResourceTableOptions } from "../types/table.types";

const resolveUpdater = <T>(
  updater: T | ((prev: T) => T),
  previous: T,
): T =>
  typeof updater === "function" ? (updater as (prev: T) => T)(previous) : updater;

export const useResourceTable = <T extends BaseRecord = BaseRecord>(
  options: UseResourceTableOptions<T>,
) => {
  const {
    resource,
    data,
    columns: overrideColumns,
    total,
    getRowId: customGetRowId,
    pagination: controlledPagination,
    onPaginationChange,
    manualPagination: explicitManualPagination,
    sorting: controlledSorting,
    onSortingChange,
    manualSorting: explicitManualSorting,
    columnFilters: controlledColumnFilters,
    onColumnFiltersChange,
    manualFiltering: explicitManualFiltering,
    globalFilter: controlledGlobalFilter,
    onGlobalFilterChange,
    columnVisibility: controlledColumnVisibility,
    onColumnVisibilityChange,
    enableRowSelection = false,
    rowSelection: controlledRowSelection,
    onRowSelectionChange,
    hasActionsColumn,
  } = options;

  const resolvedColumns = useMemo(
    () => resolveResourceColumns(resource, overrideColumns),
    [resource, overrideColumns],
  );

  const [internalPagination, setInternalPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [internalSorting, setInternalSorting] = useState<SortingState>([]);
  const [internalColumnFilters, setInternalColumnFilters] =
    useState<ColumnFiltersState>([]);
  const [internalGlobalFilter, setInternalGlobalFilter] = useState("");
  const [internalColumnVisibility, setInternalColumnVisibility] =
    useState<VisibilityState>(() =>
      buildInitialColumnVisibility(resolvedColumns),
    );
  const [internalRowSelection, setInternalRowSelection] =
    useState<RowSelectionState>({});

  const pagination = controlledPagination ?? internalPagination;
  const sorting = controlledSorting ?? internalSorting;
  const columnFilters = controlledColumnFilters ?? internalColumnFilters;
  const globalFilter = controlledGlobalFilter ?? internalGlobalFilter;
  const columnVisibility =
    controlledColumnVisibility ?? internalColumnVisibility;
  const rowSelection = controlledRowSelection ?? internalRowSelection;

  const manualPagination =
    explicitManualPagination ??
    Boolean(onPaginationChange || total !== undefined);
  const manualSorting = explicitManualSorting ?? Boolean(onSortingChange);
  const manualFiltering =
    explicitManualFiltering ??
    Boolean(onColumnFiltersChange || onGlobalFilterChange);

  const resolveRowId = useCallback(
    (row: T, index: number) =>
      customGetRowId
        ? customGetRowId(row, index)
        : getResourceRowId(row, index, resource.primaryKey),
    [customGetRowId, resource.primaryKey],
  );

  const tableColumns = useMemo(
    () =>
      buildTanStackColumns<T>({
        columns: resolvedColumns,
        enableRowSelection: Boolean(enableRowSelection),
        hasActionsColumn,
      }),
    [enableRowSelection, resolvedColumns, hasActionsColumn],
  );

  const handlePaginationChange: OnChangeFn<PaginationState> = useCallback(
    (updater) => {
      const next = resolveUpdater(updater, pagination);
      if (onPaginationChange) onPaginationChange(next);
      else setInternalPagination(next);
    },
    [pagination, onPaginationChange],
  );

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    (updater) => {
      const next = resolveUpdater(updater, sorting);
      if (onSortingChange) onSortingChange(next);
      else setInternalSorting(next);
    },
    [sorting, onSortingChange],
  );

  const handleColumnFiltersChange: OnChangeFn<ColumnFiltersState> =
    useCallback(
      (updater) => {
        const next = resolveUpdater(updater, columnFilters);
        if (onColumnFiltersChange) onColumnFiltersChange(next);
        else setInternalColumnFilters(next);
      },
      [columnFilters, onColumnFiltersChange],
    );

  const handleGlobalFilterChange: OnChangeFn<string> = useCallback(
    (updater) => {
      const next = resolveUpdater(updater, globalFilter);
      if (onGlobalFilterChange) onGlobalFilterChange(next);
      else setInternalGlobalFilter(next);
    },
    [globalFilter, onGlobalFilterChange],
  );

  const handleColumnVisibilityChange: OnChangeFn<VisibilityState> =
    useCallback(
      (updater) => {
        const next = resolveUpdater(updater, columnVisibility);
        if (onColumnVisibilityChange) onColumnVisibilityChange(next);
        else setInternalColumnVisibility(next);
      },
      [columnVisibility, onColumnVisibilityChange],
    );

  const handleRowSelectionChange: OnChangeFn<RowSelectionState> = useCallback(
    (updater) => {
      const next = resolveUpdater(updater, rowSelection);
      if (onRowSelectionChange) {
        onRowSelectionChange(next, getSelectedRows(data, next, resolveRowId));
      } else {
        setInternalRowSelection(next);
      }
    },
    [rowSelection, onRowSelectionChange, data, resolveRowId],
  );

  const pageCount =
    manualPagination && total !== undefined
      ? Math.max(1, Math.ceil(total / pagination.pageSize))
      : undefined;

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable<T>({
    data,
    columns: tableColumns,
    getRowId: resolveRowId,
    state: {
      pagination,
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
      rowSelection,
    },
    pageCount,
    manualPagination,
    manualSorting,
    manualFiltering,
    enableRowSelection,
    onPaginationChange: handlePaginationChange,
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: handleColumnFiltersChange,
    onGlobalFilterChange: handleGlobalFilterChange,
    onColumnVisibilityChange: handleColumnVisibilityChange,
    onRowSelectionChange: handleRowSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    ...(manualSorting ? {} : { getSortedRowModel: getSortedRowModel() }),
    ...(manualFiltering ? {} : { getFilteredRowModel: getFilteredRowModel() }),
    ...(manualPagination
      ? {}
      : { getPaginationRowModel: getPaginationRowModel() }),
  });

  const selectedRows = useMemo(
    () => getSelectedRows(data, rowSelection, resolveRowId),
    [data, rowSelection, resolveRowId],
  );

  const clearSelection = useCallback(() => {
    handleRowSelectionChange({});
  }, [handleRowSelectionChange]);

  return {
    table,
    resolvedColumns,
    selectedRows,
    clearSelection,
    totalCount:
      total ??
      (manualFiltering ? data.length : table.getFilteredRowModel().rows.length),
  };
};
