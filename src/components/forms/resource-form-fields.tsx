"use client";

import type { BaseRecord } from "@refinedev/core";
import { useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { getSortedFormFields } from "@/lib/form/form-defaults";
import { cn } from "@/lib/utils";
import type { FormMode, ResourceConfig } from "@/types/resource";
import { FieldNodeRenderer } from "./resource-field-node";
import { SectionGroup } from "./resource-form-fields-section-group";

type ResourceFormFieldsProps<T extends BaseRecord = BaseRecord> = {
  resource: ResourceConfig<T>;
  mode: FormMode;
  disabled?: boolean;
  columns?: 1 | 2;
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
