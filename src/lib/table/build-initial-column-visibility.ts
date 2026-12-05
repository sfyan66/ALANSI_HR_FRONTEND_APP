import type { BaseRecord } from "@refinedev/core";
import type { VisibilityState } from "@tanstack/react-table";
import type { ResourceColumnConfig } from "@/types/resource";

/**
 * Builds the initial TanStack Table VisibilityState from columns marked `hidden: true`.
 */
export const buildInitialColumnVisibility = <T extends BaseRecord>(
  columns: ResourceColumnConfig<T>[],
): VisibilityState => {
  const visibility: VisibilityState = {};

  columns.forEach((column, index) => {
    const columnId = column.id ?? column.accessorKey ?? `column_${index}`;
    if (column.hidden) {
      visibility[columnId] = false;
    }
  });

  return visibility;
};
