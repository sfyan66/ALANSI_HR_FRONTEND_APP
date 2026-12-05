"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { TableBulkActions } from "./table-bulk-actions";
import { TableColumnVisibility } from "./table-column-visibility";
import { TableFilters } from "./table-filters";
import { TableGlobalSearch } from "./table-global-search";

type TableToolbarProps<T extends BaseRecord = BaseRecord> = {
  table: Table<T>;
  enableGlobalSearch: boolean;
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
  searchPlaceholder?: string;
  searchDebounceMs?: number;
  enableColumnVisibility: boolean;
  selectedRows: T[];
  clearSelection: () => void;
  renderBulkActions?: (
    selectedRows: T[],
    clearSelection: () => void,
  ) => ReactNode;
  toolbarActions?: ReactNode;
};

export const TableToolbar = <T extends BaseRecord = BaseRecord>({
  table,
  enableGlobalSearch,
  globalFilter,
  onGlobalFilterChange,
  searchPlaceholder,
  searchDebounceMs,
  enableColumnVisibility,
  selectedRows,
  clearSelection,
  renderBulkActions,
  toolbarActions,
}: TableToolbarProps<T>) => {
  const hasFilters = table
    .getAllLeafColumns()
    .some((column) => column.getCanFilter());
  const hasTopControls =
    enableGlobalSearch || hasFilters || enableColumnVisibility || toolbarActions;

  if (!hasTopControls && selectedRows.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {hasTopControls && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            {enableGlobalSearch && (
              <TableGlobalSearch
                value={globalFilter}
                onChange={onGlobalFilterChange}
                placeholder={searchPlaceholder}
                debounceMs={searchDebounceMs}
              />
            )}

            {hasFilters && <TableFilters table={table} />}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {enableColumnVisibility && <TableColumnVisibility table={table} />}
            {toolbarActions}
          </div>
        </div>
      )}

      <TableBulkActions
        selectedRows={selectedRows}
        clearSelection={clearSelection}
        renderBulkActions={renderBulkActions}
      />
    </div>
  );
};
