"use client";

import type { BaseRecord } from "@refinedev/core";
import type { ComponentType, ReactNode } from "react";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import type { ResourceConfig, ResourceShowFieldProps } from "@/types/resource";
import { getSortedShowFields } from "../helpers/get-sorted-show-fields";
import { ResourceShowFieldItem } from "./resource-show-field-item";
import { ResourceShowSectionGroup } from "./resource-show-section-group";

type ResourceShowFieldsProps<T extends BaseRecord = BaseRecord> = {
  resource: ResourceConfig<T>;
  record: T;
  columns?: 1 | 2;
  customFields?: Partial<
    Record<keyof T & string, ComponentType<ResourceShowFieldProps<T>>>
  >;
  renderField?: (context: ResourceShowFieldProps<T>) => ReactNode;
  className?: string;
};

export const ResourceShowFields = <T extends BaseRecord = BaseRecord>({
  resource,
  record,
  columns = 2,
  customFields,
  renderField,
  className,
}: ResourceShowFieldsProps<T>) => {
  const sortedFields = useMemo(
    () => getSortedShowFields(resource.fields),
    [resource.fields],
  );

  const sections = resource.sections;

  if (!sections?.length) {
    return (
      <div className={cn("rounded-lg border bg-card p-6", className)}>
        <dl
          className={cn(
            "grid gap-6",
            columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
          )}
        >
          {sortedFields.map((field) => (
            <ResourceShowFieldItem
              key={field.name}
              field={field}
              record={record}
              gridColumns={columns}
              customFields={customFields}
              renderField={renderField}
            />
          ))}
        </dl>
      </div>
    );
  }

  const sectionIds = new Set(sections.map((section) => section.id));
  const ungroupedFields = sortedFields.filter(
    (field) => !field.section || !sectionIds.has(field.section),
  );

  return (
    <div className={cn("space-y-6", className)}>
      {sections.map((section) => {
        const sectionFields = sortedFields.filter(
          (field) => field.section === section.id,
        );
        if (sectionFields.length === 0) return null;

        return (
          <ResourceShowSectionGroup
            key={section.id}
            section={section}
            fields={sectionFields}
            record={record}
            fallbackColumns={columns}
            customFields={customFields}
            renderField={renderField}
          />
        );
      })}

      {ungroupedFields.length > 0 && (
        <div className="rounded-lg border bg-card p-6">
          <dl
            className={cn(
              "grid gap-6",
              columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
            )}
          >
            {ungroupedFields.map((field) => (
              <ResourceShowFieldItem
                key={field.name}
                field={field}
                record={record}
                gridColumns={columns}
                customFields={customFields}
                renderField={renderField}
              />
            ))}
          </dl>
        </div>
      )}
    </div>
  );
};
