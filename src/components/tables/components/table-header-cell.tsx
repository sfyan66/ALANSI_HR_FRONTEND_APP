"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Header, Table } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { TableHead } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { ResourceTableColumnMeta } from "../types/table.types";
import { TableSelectAllCheckbox } from "./table-select-all-checkbox";

type TableHeaderCellProps<T extends BaseRecord = BaseRecord> = {
  header: Header<T, unknown>;
  table: Table<T>;
};

const getAlignmentClass = (align?: "start" | "center" | "end"): string => {
  if (align === "center") return "text-center";
  if (align === "end") return "text-end";
  return "text-start";
};

export const TableHeaderCell = <T extends BaseRecord = BaseRecord>({
  header,
  table,
}: TableHeaderCellProps<T>) => {
  const meta = header.column.columnDef.meta as
    | ResourceTableColumnMeta<T>
    | undefined;

  if (meta?.kind === "select") {
    return (
      <TableHead className="w-10 text-center">
        <TableSelectAllCheckbox table={table} />
      </TableHead>
    );
  }

  if (meta?.kind === "actions") {
    return (
      <TableHead className="w-24 text-end">
        <span>Actions</span>
      </TableHead>
    );
  }

  const columnConfig = meta?.columnConfig;
  const alignClass = getAlignmentClass(columnConfig?.align);
  const canSort = header.column.getCanSort();
  const sortDirection = header.column.getIsSorted();

  const headerContent =
    typeof columnConfig?.header === "function"
      ? columnConfig.header({ columnId: header.column.id })
      : (columnConfig?.header ?? header.column.id);

  return (
    <TableHead
      className={cn(alignClass)}
      style={
        columnConfig?.width !== undefined
          ? { width: columnConfig.width }
          : undefined
      }
    >
      {canSort ? (
        <button
          type="button"
          onClick={header.column.getToggleSortingHandler()}
          className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-foreground/80"
        >
          <span>{headerContent}</span>
          {sortDirection === "asc" ? (
            <ArrowUp className="size-3.5" />
          ) : sortDirection === "desc" ? (
            <ArrowDown className="size-3.5" />
          ) : (
            <ArrowUpDown className="size-3.5 text-muted-foreground/60" />
          )}
        </button>
      ) : (
        headerContent
      )}
    </TableHead>
  );
};
