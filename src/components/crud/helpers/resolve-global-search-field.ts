import type { BaseRecord } from "@refinedev/core";
import type { ResourceColumnConfig, ResourceConfig } from "@/types/resource";

/**
 * Resolves a single field key to target for server-side global search so
 * queries remain compatible with Remult filters (which reject OR groups).
 */
export const resolveGlobalSearchField = <T extends BaseRecord = BaseRecord>(
  resource: ResourceConfig<T>,
  overrideColumns?: ResourceColumnConfig<T>[],
  explicitField?: string,
): string | undefined => {
  if (explicitField) {
    return explicitField;
  }

  const columns = overrideColumns?.length ? overrideColumns : resource.columns;
  const searchableColumn = columns?.find((column) => column.searchable);
  if (searchableColumn) {
    return searchableColumn.accessorKey ?? searchableColumn.id;
  }

  const searchableField = resource.fields.find((field) => field.searchable);
  if (searchableField) {
    return searchableField.accessorKey ?? searchableField.name;
  }

  return undefined;
};
