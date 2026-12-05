"use client";

import type { BaseRecord } from "@refinedev/core";
import type { FormMode, ResourceFieldConfig } from "@/types/resource";
import {
  BooleanField,
  EmailField,
  NumberField,
  PasswordField,
  TextField,
  TextareaField,
} from "./basic/basic-fields-client";
import { DateField, DateTimeField, TimeField } from "./date/date-fields-client";
import {
  AsyncRelationField,
  MultiSelectField,
  RelationField,
  SelectField,
} from "./selection/selection-fields-client";
import type { FieldOption } from "./selection/types";

export type MappedFieldProps = {
  name: string;
  label: string;
  description?: string;
  placeholder?: string;
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur?: () => void;
  disabled: boolean;
  required: boolean | undefined;
  error: string | undefined;
  values?: Record<string, unknown>;
  mode?: FormMode;
};

type FieldMapperProps<T extends BaseRecord = BaseRecord> = {
  field: ResourceFieldConfig<T>;
  fieldProps: MappedFieldProps;
  options: FieldOption[];
  loadOptions?: (search: string) => Promise<FieldOption[]>;
};

export const FieldMapper = <T extends BaseRecord = BaseRecord>({
  field,
  fieldProps,
  options,
  loadOptions,
}: FieldMapperProps<T>) => {
  const stringValue =
    typeof fieldProps.value === "string" ? fieldProps.value : "";

  const baseInputProps = {
    label: fieldProps.label,
    placeholder: fieldProps.placeholder,
    disabled: fieldProps.disabled,
    required: fieldProps.required,
    error: fieldProps.error,
  };

  switch (field.type) {
    case "text":
      return (
        <TextField
          {...baseInputProps}
          value={stringValue}
          onChange={fieldProps.onChange}
        />
      );

    case "email":
      return (
        <EmailField
          {...baseInputProps}
          value={stringValue}
          onChange={fieldProps.onChange}
        />
      );

    case "number":
      return (
        <NumberField
          {...baseInputProps}
          value={typeof fieldProps.value === "number" ? fieldProps.value : undefined}
          onChange={fieldProps.onChange}
        />
      );

    case "password":
      return (
        <PasswordField
          {...baseInputProps}
          value={stringValue}
          onChange={fieldProps.onChange}
        />
      );

    case "textarea":
      return (
        <TextareaField
          {...baseInputProps}
          value={stringValue}
          onChange={fieldProps.onChange}
        />
      );

    case "boolean":
      return (
        <BooleanField
          label={fieldProps.label}
          disabled={fieldProps.disabled}
          required={fieldProps.required}
          error={fieldProps.error}
          value={Boolean(fieldProps.value)}
          onChange={fieldProps.onChange}
        />
      );

    case "select":
      return (
        <SelectField
          {...baseInputProps}
          value={
            fieldProps.value === undefined || fieldProps.value === null
              ? ""
              : String(fieldProps.value)
          }
          onChange={fieldProps.onChange}
          options={options}
        />
      );

    case "multi-select":
      return (
        <MultiSelectField
          {...baseInputProps}
          value={
            Array.isArray(fieldProps.value)
              ? fieldProps.value.map(String)
              : []
          }
          onChange={fieldProps.onChange}
          options={options}
        />
      );

    case "relation":
      return (
        <RelationField
          {...baseInputProps}
          value={typeof fieldProps.value === "string" ? fieldProps.value : null}
          onChange={(nextValue) =>
            fieldProps.onChange(nextValue ?? undefined)
          }
          options={options}
        />
      );

    case "async-relation": {
      const resolvedLoader =
        loadOptions ??
        (field.loadOptions
          ? (search: string) =>
              field.loadOptions!(search, fieldProps.values as Partial<T>)
          : undefined);

      if (!resolvedLoader) {
        throw new Error(`Field "${field.name}" requires loadOptions`);
      }

      return (
        <AsyncRelationField
          {...baseInputProps}
          value={typeof fieldProps.value === "string" ? fieldProps.value : null}
          onChange={(nextValue) =>
            fieldProps.onChange(nextValue ?? undefined)
          }
          loadOptions={resolvedLoader}
        />
      );
    }

    case "date":
      return (
        <DateField
          label={fieldProps.label}
          disabled={fieldProps.disabled}
          required={fieldProps.required}
          error={fieldProps.error}
          value={stringValue}
          onChange={(nextValue) =>
            fieldProps.onChange(nextValue || undefined)
          }
        />
      );

    case "datetime":
      return (
        <DateTimeField
          label={fieldProps.label}
          disabled={fieldProps.disabled}
          required={fieldProps.required}
          error={fieldProps.error}
          value={stringValue}
          onChange={(nextValue) =>
            fieldProps.onChange(nextValue || undefined)
          }
        />
      );

    case "time":
      return (
        <TimeField
          label={fieldProps.label}
          disabled={fieldProps.disabled}
          required={fieldProps.required}
          error={fieldProps.error}
          value={stringValue}
          onChange={(nextValue) =>
            fieldProps.onChange(nextValue || undefined)
          }
        />
      );

    case "custom": {
      if (!field.component) {
        throw new Error(`Custom field "${field.name}" requires a component`);
      }

      const CustomComponent = field.component;

      return (
        <CustomComponent
          name={fieldProps.name}
          label={fieldProps.label}
          description={fieldProps.description}
          placeholder={fieldProps.placeholder}
          value={fieldProps.value}
          onChange={fieldProps.onChange}
          onBlur={fieldProps.onBlur}
          disabled={fieldProps.disabled}
          required={fieldProps.required}
          error={fieldProps.error}
          values={fieldProps.values}
          mode={fieldProps.mode}
          {...field.componentProps}
        />
      );
    }

    default:
      return null;
  }
};
