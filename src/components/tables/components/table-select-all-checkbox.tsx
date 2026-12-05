"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Table } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";

type TableSelectAllCheckboxProps<T extends BaseRecord = BaseRecord> = {
  table: Table<T>;
};

export const TableSelectAllCheckbox = <T extends BaseRecord = BaseRecord>({
  table,
}: TableSelectAllCheckboxProps<T>) => {
  const isAllSelected = table.getIsAllPageRowsSelected();
  const isSomeSelected = table.getIsSomePageRowsSelected();

  return (
    <Checkbox
      checked={isAllSelected}
      indeterminate={!isAllSelected && isSomeSelected}
      onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked === true)}
      aria-label="Select all rows on page"
    />
  );
};
