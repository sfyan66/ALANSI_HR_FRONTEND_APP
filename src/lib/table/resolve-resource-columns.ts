import type { BaseRecord } from "@refinedev/core";
import type {
  ResourceColumnConfig,
  ResourceConfig,
  ResourceFieldConfig,
} from "@/types/resource";

const mapFieldToColumn = <T extends BaseRecord>(
  field: ResourceFieldConfig<T>,
): ResourceColumnConfig<T> => ({
  id: field.accessorKey ?? field.name,
  accessorKey: field.accessorKey ?? field.name,
  header: field.header ?? field.label,
  type: field.type,
  sortable: field.sortable,
  filterable: field.filterable,
  searchable: field.searchable,
  hidden: field.listHidden,
  align: field.align,
  width: field.width,
  format: field.format,
  cell: field.cell,
  options: Array.isArray(field.options) ? field.options : undefined,
  filterType: field.filterType,
});

/**
 * Resolves normalized ResourceColumnConfig[] from an optional override list,
 * `resource.columns`, or `resource.fields` where `list !== false`.
 */
export const resolveResourceColumns = <T extends BaseRecord>(
  resource: ResourceConfig<T>,
  overrideColumns?: ResourceColumnConfig<T>[],
): ResourceColumnConfig<T>[] => {
  if (overrideColumns?.length) {
    return overrideColumns;
  }

  if (resource.columns?.length) {
    return resource.columns;
  }

  return resource.fields
    .filter((field) => field.list !== false)
    .map(mapFieldToColumn);
};
