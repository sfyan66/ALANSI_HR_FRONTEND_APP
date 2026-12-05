"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Row } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";

type TableRowCheckboxProps<T extends BaseRecord = BaseRecord> = {
  row: Row<T>;
};

export const TableRowCheckbox = <T extends BaseRecord = BaseRecord>({
  row,
}: TableRowCheckboxProps<T>) => {
  return (
    <Checkbox
      checked={row.getIsSelected()}
      disabled={!row.getCanSelect()}
      onCheckedChange={(checked) => row.toggleSelected(checked === true)}
      onClick={(event) => event.stopPropagation()}
      aria-label="Select row"
    />
  );
};
