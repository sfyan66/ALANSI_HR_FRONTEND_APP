"use client";

import type { BaseRecord } from "@refinedev/core";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { getSortedFormFields } from "@/lib/form/form-defaults";
import { cn } from "@/lib/utils";
import type {
  FormMode,
  ResourceConfig,
  ResourceFieldConfig,
  ResourceFormSection,
} from "@/types/resource";
import { FieldNodeRenderer } from "./resource-field-node";

type ResourceFormFieldsProps<T extends BaseRecord = BaseRecord> = {
  resource: ResourceConfig<T>;
  mode: FormMode;
  disabled?: boolean;
  columns?: 1 | 2;
};

type SectionGroupProps<T extends BaseRecord = BaseRecord> = {
  section: ResourceFormSection;
  fields: ResourceFieldConfig<T>[];
  formValues: Record<string, unknown>;
  mode: FormMode;
  disabled: boolean;
  fallbackColumns: 1 | 2;
};

const SectionGroup = <T extends BaseRecord = BaseRecord>({
  section,
  fields,
  formValues,
  mode,
  disabled,
  fallbackColumns,
}: SectionGroupProps<T>) => {
  const [collapsed, setCollapsed] = useState(
    Boolean(section.collapsible && section.defaultCollapsed),
  );
  const gridColumns = section.columns ?? fallbackColumns;

  return (
    <section className="rounded-lg border bg-card p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <h3 className="text-base font-semibold leading-none">
            {section.title}
          </h3>
          {section.description && (
            <p className="text-sm text-muted-foreground">
              {section.description}
            </p>
          )}
        </div>

        {section.collapsible && (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-expanded={!collapsed}
            className="inline-flex items-center gap-1 rounded-md p-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ChevronDown
              className={cn(
                "size-4 transition-transform",
                collapsed && "-rotate-90",
              )}
            />
          </button>
        )}
      </div>

      {!collapsed && (
        <div
          className={cn(
            "grid gap-4",
            gridColumns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
          )}
        >
          {fields.map((field) => (
            <FieldNodeRenderer
              key={field.name}
              field={field}
              formValues={formValues}
              mode={mode}
              formDisabled={disabled}
              gridColumns={gridColumns}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export const ResourceFormFields = <T extends BaseRecord = BaseRecord>({
  resource,
  mode,
  disabled = false,
  columns = 1,
}: ResourceFormFieldsProps<T>) => {
  const { control } = useFormContext();
  const watchedValues = useWatch({ control });
  const formValues = useMemo(
    () => (watchedValues ?? {}) as Record<string, unknown>,
    [watchedValues],
  );

  const sortedFields = useMemo(
    () => getSortedFormFields(resource.fields),
    [resource.fields],
  );

  const sections = resource.sections;

  if (!sections?.length) {
    return (
      <div
        className={cn(
          "grid gap-4",
          columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
        )}
      >
        {sortedFields.map((field) => (
          <FieldNodeRenderer
            key={field.name}
            field={field}
            formValues={formValues}
            mode={mode}
            formDisabled={disabled}
            gridColumns={columns}
          />
        ))}
      </div>
    );
  }

  const sectionIds = new Set(sections.map((section) => section.id));
  const ungroupedFields = sortedFields.filter(
    (field) => !field.section || !sectionIds.has(field.section),
  );

  return (
    <div className="space-y-6">
      {sections.map((section) => {
        const sectionFields = sortedFields.filter(
          (field) => field.section === section.id,
        );
        if (sectionFields.length === 0) return null;

        return (
          <SectionGroup
            key={section.id}
            section={section}
            fields={sectionFields}
            formValues={formValues}
            mode={mode}
            disabled={disabled}
            fallbackColumns={columns}
          />
        );
      })}

      {ungroupedFields.length > 0 && (
        <div
          className={cn(
            "grid gap-4",
            columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
          )}
        >
          {ungroupedFields.map((field) => (
            <FieldNodeRenderer
              key={field.name}
              field={field}
              formValues={formValues}
              mode={mode}
              formDisabled={disabled}
              gridColumns={columns}
            />
          ))}
        </div>
      )}
    </div>
  );
};
