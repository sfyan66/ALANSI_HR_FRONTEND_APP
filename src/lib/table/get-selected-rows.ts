import type { BaseRecord } from "@refinedev/core";
import type { RowSelectionState } from "@tanstack/react-table";

/**
 * Returns the subset of rows in `data` whose resolved IDs are selected.
 */
export const getSelectedRows = <T extends BaseRecord>(
  data: T[],
  rowSelection: RowSelectionState,
  resolveRowId: (row: T, index: number) => string,
): T[] =>
  data.filter((row, index) => Boolean(rowSelection[resolveRowId(row, index)]));
