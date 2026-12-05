"use client";

import type { BaseRecord } from "@refinedev/core";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { DeleteConfirmationDialog } from "./components/delete-confirmation-dialog";
import { TableContent } from "./components/table-content";
import { TablePagination } from "./components/table-pagination";
import { TableToolbar } from "./components/table-toolbar";
import { useResourceTable } from "./hooks/use-resource-table";
import type {
  PendingConfirmAction,
  ResourceTableProps,
} from "./types/table.types";

export const ResourceTable = <T extends BaseRecord = BaseRecord>({
  resource,
  data,
  columns,
  total,
  isLoading = false,
  isFetching = false,
  getRowId,
  pagination,
  onPaginationChange,
  manualPagination,
  pageSizeOptions,
  sorting,
  onSortingChange,
  manualSorting,
  columnFilters,
  onColumnFiltersChange,
  manualFiltering,
  globalFilter,
  onGlobalFilterChange,
  enableGlobalSearch = true,
  searchPlaceholder,
  searchDebounceMs,
  enableColumnVisibility = true,
  columnVisibility,
  onColumnVisibilityChange,
  enableRowSelection = false,
  rowSelection,
  onRowSelectionChange,
  renderBulkActions,
  onView,
  onEdit,
  onDelete,
  actions,
  deleteConfirmTitle,
  deleteConfirmDescription,
  onRowClick,
  emptyTitle,
  emptyDescription,
  emptyState,
  toolbarActions,
  className,
}: ResourceTableProps<T>) => {
  const [pendingConfirm, setPendingConfirm] =
    useState<PendingConfirmAction | null>(null);

  const customActions = actions ?? resource.actions ?? [];
  const hasActionsColumn = Boolean(
    onView || onEdit || onDelete || customActions.length > 0,
  );

  const { table, selectedRows, clearSelection, totalCount } =
    useResourceTable<T>({
      resource,
      data,
      columns,
      total,
      getRowId,
      pagination,
      onPaginationChange,
      manualPagination,
      sorting,
      onSortingChange,
      manualSorting,
      columnFilters,
      onColumnFiltersChange,
      manualFiltering,
      globalFilter,
      onGlobalFilterChange,
      columnVisibility,
      onColumnVisibilityChange,
      enableRowSelection,
      rowSelection,
      onRowSelectionChange,
      hasActionsColumn,
    });

  const activeGlobalFilter = String(table.getState().globalFilter ?? "");

  return (
    <div className={cn("space-y-4", className)}>
      <TableToolbar
        table={table}
        enableGlobalSearch={enableGlobalSearch}
        globalFilter={activeGlobalFilter}
        onGlobalFilterChange={table.setGlobalFilter}
        searchPlaceholder={searchPlaceholder ?? `Search ${resource.label.toLowerCase()}...`}
        searchDebounceMs={searchDebounceMs}
        enableColumnVisibility={enableColumnVisibility}
        selectedRows={selectedRows}
        clearSelection={clearSelection}
        renderBulkActions={renderBulkActions}
        toolbarActions={toolbarActions}
      />

      <TableContent
        table={table}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
        emptyState={emptyState}
        onRowClick={onRowClick}
        onView={onView}
        onEdit={onEdit}
        onDelete={onDelete}
        customActions={customActions}
        deleteConfirmTitle={deleteConfirmTitle}
        deleteConfirmDescription={deleteConfirmDescription}
        onRequestConfirm={setPendingConfirm}
      />

      <TablePagination
        table={table}
        totalCount={totalCount}
        pageSizeOptions={pageSizeOptions}
      />

      <DeleteConfirmationDialog
        pendingAction={pendingConfirm}
        onClose={() => setPendingConfirm(null)}
      />
    </div>
  );
};
