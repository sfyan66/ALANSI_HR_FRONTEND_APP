"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Table } from "@tanstack/react-table";
import { Filter, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { TableColumnFilterInput } from "./table-column-filter-input";

type TableFiltersProps<T extends BaseRecord = BaseRecord> = {
  table: Table<T>;
};

export const TableFilters = <T extends BaseRecord = BaseRecord>({
  table,
}: TableFiltersProps<T>) => {
  const filterableColumns = table
    .getAllLeafColumns()
    .filter((column) => column.getCanFilter());

  if (filterableColumns.length === 0) {
    return null;
  }

  const activeFiltersCount = table.getState().columnFilters.length;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button type="button" variant="outline" size="sm" className="gap-1.5" />
        }
      >
        <Filter className="size-4" />
        <span>Filters</span>
        {activeFiltersCount > 0 && (
          <Badge variant="secondary" className="px-1.5">
            {activeFiltersCount}
          </Badge>
        )}
      </PopoverTrigger>

      <PopoverContent align="start" className="w-80 space-y-4 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Filter Records</span>
          {activeFiltersCount > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => table.resetColumnFilters()}
            >
              <X className="size-3.5" />
              Clear all
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {filterableColumns.map((column) => (
            <TableColumnFilterInput key={column.id} column={column} />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
