import type { BaseRecord } from "@refinedev/core";
import type { ResourceFieldConfig } from "@/types/resource";

/**
 * Filters fields enabled for detail view (`show !== false`) and sorts stably by `order`.
 */
export const getSortedShowFields = <T = BaseRecord>(
  fields: ResourceFieldConfig<T>[],
): ResourceFieldConfig<T>[] =>
  fields
    .map((field, index) => ({ field, index }))
    .filter(({ field }) => field.show !== false)
    .sort((a, b) => {
      const aOrder = a.field.order ?? Number.MAX_SAFE_INTEGER;
      const bOrder = b.field.order ?? Number.MAX_SAFE_INTEGER;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return a.index - b.index;
    })
    .map(({ field }) => field);
