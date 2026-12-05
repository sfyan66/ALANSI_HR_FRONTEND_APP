import { Controller, useFormContext } from "react-hook-form";
import { FieldMapper } from "./resource-field-mapper";
import type { ResourceFieldConfig } from "@/types/resource";

type FieldRendererProps = {
  field: ResourceFieldConfig;
  disabled?: boolean;
};

export const FieldRenderer = ({
  field,
  disabled = false,
}: FieldRendererProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={field.name}
      control={control}
      render={({ field: formField, fieldState }) => {
        const fieldProps = {
          label: field.label,
          value: formField.value,
          onChange: formField.onChange,
          disabled,
          required: field.required,
          error: fieldState.error?.message,
        };

        const options = (field.options ?? []).map((option) => ({
          label: option.label,
          value: String(option.value),
        }));

        return FieldMapper({ field, fieldProps, options });
      }}
    />
  );
};
