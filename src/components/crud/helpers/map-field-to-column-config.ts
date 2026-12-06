import type { BaseRecord } from "@refinedev/core";
import { resolveFieldOptions } from "@/lib/form/form-defaults";
import type {
  ResourceColumnConfig,
  ResourceFieldConfig,
} from "@/types/resource";

/**
 * Adapts a ResourceFieldConfig to a ResourceColumnConfig so detail views can reuse
 * table cell formatting logic consistently.
 */
export const mapFieldToColumnConfig = <T extends BaseRecord>(
  field: ResourceFieldConfig<T>,
  record?: T,
): ResourceColumnConfig<T> => ({
  id: field.accessorKey ?? field.name,
  accessorKey: field.accessorKey ?? field.name,
  header: field.label,
  type: field.type,
  format: field.format,
  cell: field.cell,
  options: field.options
    ? resolveFieldOptions(field.options, {
        mode: "edit",
        values: (record ?? {}) as Partial<T>,
      })
    : undefined,
});
