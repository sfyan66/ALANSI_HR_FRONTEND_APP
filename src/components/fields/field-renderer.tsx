"use client";

import type { BaseRecord } from "@refinedev/core";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { FormMode, ResourceFieldConfig } from "@/types/resource";
import { FieldMapper } from "./resource-field-mapper";
import type { FieldOption } from "./selection/types";

export type FieldRendererProps<T extends BaseRecord = BaseRecord> = {
  field: ResourceFieldConfig<T>;
  namePrefix?: string;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  options?: FieldOption[];
  loadOptions?: (search: string) => Promise<FieldOption[]>;
  formValues?: Record<string, unknown>;
  mode?: FormMode;
};

export const FieldRenderer = <T extends BaseRecord = BaseRecord>({
  field,
  namePrefix,
  disabled = false,
  required,
  label,
  options,
  loadOptions,
  formValues,
  mode = "create",
}: FieldRendererProps<T>) => {
  const { control } = useFormContext();
  const fieldPath = namePrefix ? `${namePrefix}.${field.name}` : field.name;

  const resolvedOptions: FieldOption[] =
    options ??
    (Array.isArray(field.options)
      ? field.options.map((option) => ({
          label: option.label,
          value: String(option.value),
          disabled: option.disabled,
        }))
      : []);

  const resolvedLabel = label ?? field.label;
  const resolvedRequired =
    required ??
    (typeof field.required === "boolean" ? field.required : undefined);

  return (
    <div className={cn("space-y-1.5", field.className)}>
      <Controller
        name={fieldPath}
        control={control}
        render={({ field: formField, fieldState }) => (
          <FieldMapper
            field={field}
            options={resolvedOptions}
            loadOptions={loadOptions}
            fieldProps={{
              name: fieldPath,
              label: resolvedLabel,
              description: field.description,
              placeholder: field.placeholder,
              value: formField.value,
              onChange: formField.onChange,
              onBlur: formField.onBlur,
              disabled,
              required: resolvedRequired,
              error: fieldState.error?.message,
              values: formValues,
              mode,
            }}
          />
        )}
      />

      {field.description && field.type !== "custom" && (
        <p className="text-[0.8rem] text-muted-foreground">
          {field.description}
        </p>
      )}
    </div>
  );
};
