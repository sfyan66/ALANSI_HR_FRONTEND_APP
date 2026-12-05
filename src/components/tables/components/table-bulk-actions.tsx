"use client";

import type { BaseRecord } from "@refinedev/core";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type TableBulkActionsProps<T extends BaseRecord = BaseRecord> = {
  selectedRows: T[];
  clearSelection: () => void;
  renderBulkActions?: (
    selectedRows: T[],
    clearSelection: () => void,
  ) => ReactNode;
};

export const TableBulkActions = <T extends BaseRecord = BaseRecord>({
  selectedRows,
  clearSelection,
  renderBulkActions,
}: TableBulkActionsProps<T>) => {
  if (selectedRows.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm">
      <div className="flex items-center gap-2">
        <span className="font-medium">
          {selectedRows.length} selected
        </span>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={clearSelection}
        >
          Clear
        </Button>
      </div>

      {renderBulkActions && (
        <div className="flex flex-wrap items-center gap-2">
          {renderBulkActions(selectedRows, clearSelection)}
        </div>
      )}
    </div>
  );
};
