"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Cell } from "@tanstack/react-table";
import { TableCell } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { ResourceActionConfig } from "@/types/resource";
import type {
  PendingConfirmAction,
  ResourceTableColumnMeta,
} from "../types/table.types";
import { FormattedCell } from "./formatted-cell";
import { TableActionsCell } from "./table-actions-cell";
import { TableRowCheckbox } from "./table-row-checkbox";

type TableBodyCellProps<T extends BaseRecord = BaseRecord> = {
  cell: Cell<T, unknown>;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void | Promise<void>;
  customActions?: ResourceActionConfig<T>[];
  deleteConfirmTitle?: string;
  deleteConfirmDescription?: string | ((row: T) => string);
  onRequestConfirm: (action: PendingConfirmAction) => void;
};

const getAlignmentClass = (align?: "start" | "center" | "end"): string => {
  if (align === "center") return "text-center";
  if (align === "end") return "text-end";
  return "text-start";
};

export const TableBodyCell = <T extends BaseRecord = BaseRecord>({
  cell,
  onView,
  onEdit,
  onDelete,
  customActions,
  deleteConfirmTitle,
  deleteConfirmDescription,
  onRequestConfirm,
}: TableBodyCellProps<T>) => {
  const meta = cell.column.columnDef.meta as
    | ResourceTableColumnMeta<T>
    | undefined;

  if (meta?.kind === "select") {
    return (
      <TableCell className="w-10 text-center">
        <TableRowCheckbox row={cell.row} />
      </TableCell>
    );
  }

  if (meta?.kind === "actions") {
    return (
      <TableCell className="w-24 text-end">
        <TableActionsCell
          row={cell.row.original}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          customActions={customActions}
          deleteConfirmTitle={deleteConfirmTitle}
          deleteConfirmDescription={deleteConfirmDescription}
          onRequestConfirm={onRequestConfirm}
        />
      </TableCell>
    );
  }

  const columnConfig = meta?.columnConfig;

  if (!columnConfig) {
    return <TableCell>{String(cell.getValue() ?? "")}</TableCell>;
  }

  return (
    <TableCell className={cn(getAlignmentClass(columnConfig.align))}>
      <FormattedCell
        value={cell.getValue()}
        row={cell.row.original}
        column={columnConfig}
      />
    </TableCell>
  );
};
