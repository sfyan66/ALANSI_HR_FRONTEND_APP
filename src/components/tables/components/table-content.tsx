"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Table as TanStackTable } from "@tanstack/react-table";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { ResourceActionConfig } from "@/types/resource";
import type { PendingConfirmAction } from "../types/table.types";
import { TableBodyCell } from "./table-body-cell";
import { TableEmptyState } from "./table-empty-state";
import { TableHeaderCell } from "./table-header-cell";
import { TableSkeleton } from "./table-skeleton";

type TableContentProps<T extends BaseRecord = BaseRecord> = {
  table: TanStackTable<T>;
  isLoading?: boolean;
  isFetching?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyState?: ReactNode;
  onRowClick?: (row: T) => void;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void | Promise<void>;
  customActions?: ResourceActionConfig<T>[];
  deleteConfirmTitle?: string;
  deleteConfirmDescription?: string | ((row: T) => string);
  onRequestConfirm: (action: PendingConfirmAction) => void;
};

export const TableContent = <T extends BaseRecord = BaseRecord>({
  table,
  isLoading = false,
  isFetching = false,
  emptyTitle,
  emptyDescription,
  emptyState,
  onRowClick,
  onView,
  onEdit,
  onDelete,
  customActions,
  deleteConfirmTitle,
  deleteConfirmDescription,
  onRequestConfirm,
}: TableContentProps<T>) => {
  const visibleColumnsCount = table.getVisibleLeafColumns().length;
  const rows = table.getRowModel().rows;

  return (
    <div className="relative rounded-lg border bg-card">
      {isFetching && !isLoading && (
        <div
          aria-label="Refreshing data"
          className="absolute top-2 end-2 z-10 inline-flex items-center gap-1.5 rounded-md border bg-background/90 px-2 py-1 text-xs text-muted-foreground shadow-xs"
        >
          <Loader2 className="size-3 animate-spin" />
          <span>Updating...</span>
        </div>
      )}

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHeaderCell key={header.id} header={header} table={table} />
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <TableSkeleton columnsCount={visibleColumnsCount} />
          ) : rows.length === 0 ? (
            <TableEmptyState
              colSpan={visibleColumnsCount}
              emptyTitle={emptyTitle}
              emptyDescription={emptyDescription}
              emptyState={emptyState}
            />
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                className={cn(onRowClick && "cursor-pointer")}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableBodyCell
                    key={cell.id}
                    cell={cell}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    customActions={customActions}
                    deleteConfirmTitle={deleteConfirmTitle}
                    deleteConfirmDescription={deleteConfirmDescription}
                    onRequestConfirm={onRequestConfirm}
                  />
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
