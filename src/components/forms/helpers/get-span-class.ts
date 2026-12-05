import { ResourceFieldConfig } from "@/types/resource";
import { BaseRecord } from "@refinedev/core";

export const getSpanClass = (
  field: ResourceFieldConfig<BaseRecord>,
  gridColumns: 1 | 2,
): string => {
  if (gridColumns !== 2) return "";

  if (
    field.colSpan === "full" ||
    field.colSpan === 2 ||
    field.type === "array" ||
    field.type === "object" ||
    field.type === "textarea"
  ) {
    return "md:col-span-2";
  }

  return "";
};
