"use client";

import type { BaseRecord } from "@refinedev/core";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ResourceActionConfig } from "@/types/resource";
import type { PendingConfirmAction } from "../types/table.types";
import { TableCustomActionsMenu } from "./table-custom-actions-menu";

type TableActionsCellProps<T extends BaseRecord = BaseRecord> = {
  row: T;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void | Promise<void>;
  customActions?: ResourceActionConfig<T>[];
  deleteConfirmTitle?: string;
  deleteConfirmDescription?: string | ((row: T) => string);
  onRequestConfirm: (action: PendingConfirmAction) => void;
};

export const TableActionsCell = <T extends BaseRecord = BaseRecord>({
  row,
  onView,
  onEdit,
  onDelete,
  customActions = [],
  deleteConfirmTitle = "Delete Record",
  deleteConfirmDescription = "Are you sure you want to delete this record? This action cannot be undone.",
  onRequestConfirm,
}: TableActionsCellProps<T>) => {
  const handleDeleteClick = () => {
    if (!onDelete) return;

    const description =
      typeof deleteConfirmDescription === "function"
        ? deleteConfirmDescription(row)
        : deleteConfirmDescription;

    onRequestConfirm({
      title: deleteConfirmTitle,
      description,
      confirmLabel: "Delete",
      cancelLabel: "Cancel",
      variant: "destructive",
      onConfirm: () => onDelete(row),
    });
  };

  return (
    <div
      className="flex items-center justify-end gap-1"
      onClick={(event) => event.stopPropagation()}
    >
      {onView && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => onView(row)}
          aria-label="View record"
          title="View"
        >
          <Eye className="size-4" />
        </Button>
      )}

      {onEdit && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => onEdit(row)}
          aria-label="Edit record"
          title="Edit"
        >
          <Pencil className="size-4" />
        </Button>
      )}

      {onDelete && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={handleDeleteClick}
          aria-label="Delete record"
          title="Delete"
          className="text-destructive hover:text-destructive"
        >
          <Trash2 className="size-4" />
        </Button>
      )}

      <TableCustomActionsMenu
        row={row}
        actions={customActions}
        onRequestConfirm={onRequestConfirm}
      />
    </div>
  );
};
