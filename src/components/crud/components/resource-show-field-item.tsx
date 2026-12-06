"use client";

import type { BaseRecord } from "@refinedev/core";
import type { ComponentType, ReactNode } from "react";
import { getSpanClass } from "@/components/forms/helpers/get-span-class";
import { resolveFieldPredicate } from "@/lib/form/form-defaults";
import { getNestedValue } from "@/lib/table/get-nested-value";
import { cn } from "@/lib/utils";
import type {
  ResourceFieldConfig,
  ResourceShowFieldProps,
} from "@/types/resource";
import { ResourceShowFieldValue } from "./resource-show-field-value";

type ResourceShowFieldItemProps<T extends BaseRecord = BaseRecord> = {
  field: ResourceFieldConfig<T>;
  record: T;
  gridColumns?: 1 | 2;
  customFields?: Partial<
    Record<keyof T & string, ComponentType<ResourceShowFieldProps<T>>>
  >;
  renderField?: (context: ResourceShowFieldProps<T>) => ReactNode;
};

export const ResourceShowFieldItem = <T extends BaseRecord = BaseRecord>({
  field,
  record,
  gridColumns = 2,
  customFields,
  renderField,
}: ResourceShowFieldItemProps<T>) => {
  const context = {
    mode: "edit" as const,
    values: record as Partial<T>,
  };

  const isVisible = resolveFieldPredicate(field.visible, context, true);
  const isHidden = resolveFieldPredicate(field.hidden, context, false);

  if (!isVisible || isHidden) {
    return null;
  }

  const value = field.accessorKey
    ? getNestedValue(record, field.accessorKey)
    : record[field.name];

  const spanClass = getSpanClass(
    field as unknown as ResourceFieldConfig<BaseRecord>,
    gridColumns,
  );

  return (
    <div className={cn("space-y-1", spanClass, field.className)}>
      <dt className="text-xs font-medium text-muted-foreground">
        {field.label}
      </dt>
      <dd className="text-sm text-foreground break-words">
        <ResourceShowFieldValue
          field={field}
          value={value}
          record={record}
          customFields={customFields}
          renderField={renderField}
        />
      </dd>
      {field.description && (
        <p className="text-xs text-muted-foreground">{field.description}</p>
      )}
    </div>
  );
};
