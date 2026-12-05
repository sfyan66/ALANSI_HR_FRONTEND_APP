"use client";

import type { BaseRecord } from "@refinedev/core";
import { getSortedFormFields } from "@/lib/form/form-defaults";
import { cn } from "@/lib/utils";
import type { FormMode, ResourceFieldConfig } from "@/types/resource";
import { FieldNodeRenderer } from "./resource-field-node";

type SectionFieldRendererProps = {
  field: ResourceFieldConfig<BaseRecord>;
  fieldPath: string;
  label: string;
  disabled?: boolean;
  formValues: Record<string, unknown>;
  mode: FormMode;
};

export const SectionFieldRenderer = ({
  field,
  fieldPath,
  label,
  disabled = false,
  formValues,
  mode,
}: SectionFieldRendererProps) => {
  const sortedSubFields = getSortedFormFields(field.fields ?? []);

  return (
    <fieldset
      disabled={disabled}
      className={cn(
        "rounded-lg border bg-card p-4 space-y-4",
        field.className,
      )}
    >
      <div className="space-y-1">
        <legend className="px-1 text-sm font-semibold">{label}</legend>
        {field.description && (
          <p className="text-[0.8rem] text-muted-foreground">
            {field.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {sortedSubFields.map((subField) => (
          <FieldNodeRenderer
            key={`${fieldPath}.${subField.name}`}
            field={subField}
            namePrefix={fieldPath}
            formValues={formValues}
            mode={mode}
            formDisabled={disabled}
            gridColumns={2}
          />
        ))}
      </div>
    </fieldset>
  );
};
