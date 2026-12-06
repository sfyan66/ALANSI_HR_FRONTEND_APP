"use client";

import type { BaseRecord } from "@refinedev/core";
import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type {
  ResourceFieldConfig,
  ResourceFormSection,
  ResourceShowFieldProps,
} from "@/types/resource";
import { ResourceShowFieldItem } from "./resource-show-field-item";

type ResourceShowSectionGroupProps<T extends BaseRecord = BaseRecord> = {
  section: ResourceFormSection;
  fields: ResourceFieldConfig<T>[];
  record: T;
  fallbackColumns: 1 | 2;
  customFields?: Partial<
    Record<keyof T & string, ComponentType<ResourceShowFieldProps<T>>>
  >;
  renderField?: (context: ResourceShowFieldProps<T>) => ReactNode;
};

export const ResourceShowSectionGroup = <T extends BaseRecord = BaseRecord>({
  section,
  fields,
  record,
  fallbackColumns,
  customFields,
  renderField,
}: ResourceShowSectionGroupProps<T>) => {
  const gridColumns = section.columns ?? fallbackColumns;

  return (
    <section className="rounded-lg border bg-card p-6 space-y-4">
      <div className="space-y-1">
        <h2 className="text-base font-semibold leading-none">
          {section.title}
        </h2>
        {section.description && (
          <p className="text-sm text-muted-foreground">{section.description}</p>
        )}
      </div>

      <dl
        className={cn(
          "grid gap-6",
          gridColumns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
        )}
      >
        {fields.map((field) => (
          <ResourceShowFieldItem
            key={field.name}
            field={field}
            record={record}
            gridColumns={gridColumns}
            customFields={customFields}
            renderField={renderField}
          />
        ))}
      </dl>
    </section>
  );
};
