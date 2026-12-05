"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Table } from "@tanstack/react-table";
import { Columns3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { ResourceTableColumnMeta } from "../types/table.types";

type TableColumnVisibilityProps<T extends BaseRecord = BaseRecord> = {
  table: Table<T>;
};

export const TableColumnVisibility = <T extends BaseRecord = BaseRecord>({
  table,
}: TableColumnVisibilityProps<T>) => {
  const hideableColumns = table
    .getAllLeafColumns()
    .filter((column) => column.getCanHide());

  if (hideableColumns.length === 0) {
    return null;
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button type="button" variant="outline" size="sm" className="gap-1.5" />
        }
      >
        <Columns3 className="size-4" />
        <span>Columns</span>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-56 p-2">
        <div className="mb-1.5 px-2 py-1 text-xs font-medium text-muted-foreground">
          Toggle columns
        </div>

        <div className="space-y-1">
          {hideableColumns.map((column) => {
            const meta = column.columnDef.meta as
              | ResourceTableColumnMeta<T>
              | undefined;
            const header = meta?.columnConfig?.header;
            const label = typeof header === "string" ? header : column.id;

            return (
              <label
                key={column.id}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
              >
                <Checkbox
                  checked={column.getIsVisible()}
                  onCheckedChange={(checked) =>
                    column.toggleVisibility(checked === true)
                  }
                />
                <span className="truncate">{label}</span>
              </label>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};
