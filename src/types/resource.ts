import type { BaseRecord } from "@refinedev/core";
import type { ComponentType } from "react";
import type { TObject } from "@sinclair/typebox";

export type ResourceTypeboxSchema = TObject;

export type FormMode = "create" | "edit";

export type ResourceFieldType =
  | "text"
  | "email"
  | "number"
  | "password"
  | "textarea"
  | "boolean"
  | "select"
  | "multi-select"
  | "relation"
  | "async-relation"
  | "date"
  | "datetime"
  | "time"
  | "array"
  | "object"
  | "custom";

export type ResourceFieldOption = {
  label: string;
  value: string | number;
  disabled?: boolean;
};

export type FieldContext<T = BaseRecord> = {
  mode: FormMode;
  values: Partial<T>;
};

export type FieldPredicate<T = BaseRecord> =
  | boolean
  | ((values: Partial<T>, context: FieldContext<T>) => boolean);

export type FieldStringResolver<T = BaseRecord> =
  | string
  | ((values: Partial<T>, context: FieldContext<T>) => string);

export type FieldOptionsResolver<T = BaseRecord> =
  | ResourceFieldOption[]
  | ((values: Partial<T>, context: FieldContext<T>) => ResourceFieldOption[]);

export type FieldValidator<T = BaseRecord> = (
  value: unknown,
  values: Partial<T>,
  context: FieldContext<T>,
) => string | undefined | Promise<string | undefined>;

export type FormValidator<T = BaseRecord> = (
  values: Partial<T>,
  context: { mode: FormMode },
) =>
  | Record<string, string | undefined>
  | undefined
  | Promise<Record<string, string | undefined> | undefined>;

export type ResourceFormSection = {
  id: string;
  title: string;
  description?: string;
  columns?: 1 | 2;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
};

export type CustomFieldProps = {
  name?: string;
  label: string;
  description?: string;
  placeholder?: string;
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur?: () => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  values?: Record<string, unknown>;
  mode?: FormMode;
};

export type ResourceFieldConfig<T = BaseRecord> = {
  name: keyof T & string;
  label: string;
  formLabel?: FieldStringResolver<T>;
  description?: string;
  placeholder?: string;
  type: ResourceFieldType;
  list?: boolean;
  show?: boolean;
  form?: boolean;
  order?: number;
  section?: string;
  colSpan?: 1 | 2 | "full";
  className?: string;
  sortable?: boolean;
  filterable?: boolean;
  hidden?: FieldPredicate<T>;
  visible?: FieldPredicate<T>;
  disabled?: FieldPredicate<T>;
  required?: FieldPredicate<T>;
  defaultValue?: unknown;
  dependsOn?: string[];
  onDependencyChange?: (
    values: Partial<T>,
    helpers: { setValue: (name: string, value: unknown) => void },
  ) => void;
  options?: FieldOptionsResolver<T>;
  loadOptions?: (
    search: string,
    values?: Partial<T>,
  ) => Promise<{ label: string; value: string }[]>;
  itemFields?: ResourceFieldConfig<Record<string, unknown>>[];
  itemLabel?: string;
  addLabel?: string;
  emptyMessage?: string;
  minItems?: number;
  maxItems?: number;
  itemDefaultValue?:
    | Record<string, unknown>
    | (() => Record<string, unknown>);
  fields?: ResourceFieldConfig<Record<string, unknown>>[];
  validate?: FieldValidator<T>;
  component?: ComponentType<CustomFieldProps>;
  componentProps?: Record<string, unknown>;
};

export type ResourceConfig<T extends BaseRecord = BaseRecord> = {
  name: string;
  label: string;
  primaryKey: keyof T & string;
  fields: ResourceFieldConfig<T>[];
  sections?: ResourceFormSection[];
  defaultValues?: Partial<T>;
  validate?: FormValidator<T>;
  schemas: {
    create: ResourceTypeboxSchema;
    update: ResourceTypeboxSchema;
  };
};
