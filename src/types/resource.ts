import type { BaseRecord } from "@refinedev/core";
import type { ComponentType, ReactNode } from "react";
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

export type ResourceShowFieldProps<T = BaseRecord> = {
  field: ResourceFieldConfig<T>;
  value: unknown;
  record: T;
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

export type ColumnFormatType =
  | "text"
  | "number"
  | "currency"
  | "boolean"
  | "date"
  | "datetime"
  | "time"
  | "badge"
  | "enum";

export type ColumnBadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline";

export type ColumnFormatOptions = {
  type?: ColumnFormatType;
  currency?: string;
  locale?: string;
  decimals?: number;
  trueLabel?: string;
  falseLabel?: string;
  badgeVariants?: Record<string, ColumnBadgeVariant>;
};

export type ColumnAlignment = "start" | "center" | "end";

export type ColumnFilterType = "text" | "select" | "boolean" | "date";

export type ResourceColumnCellContext<T = BaseRecord> = {
  value: unknown;
  row: T;
  column: ResourceColumnConfig<T>;
};

export type ResourceColumnConfig<T = BaseRecord> = {
  id?: string;
  accessorKey?: (keyof T & string) | string;
  accessorFn?: (row: T) => unknown;
  header: string | ((context: { columnId: string }) => ReactNode);
  type?: ResourceFieldType;
  sortable?: boolean;
  filterable?: boolean;
  searchable?: boolean;
  hidden?: boolean;
  enableHiding?: boolean;
  align?: ColumnAlignment;
  width?: string | number;
  format?: ColumnFormatOptions | ((value: unknown, row: T) => string);
  cell?: (context: ResourceColumnCellContext<T>) => ReactNode;
  options?: ResourceFieldOption[];
  filterType?: ColumnFilterType;
};

export type ResourceActionVariant =
  | "default"
  | "destructive"
  | "outline"
  | "ghost";

export type ResourceActionConfirmConfig<T = BaseRecord> = {
  title?: string;
  description?: string | ((row: T) => string);
  confirmLabel?: string;
  cancelLabel?: string;
};

export type ResourceActionConfig<T = BaseRecord> = {
  id: string;
  label: string;
  icon?: ComponentType<{ className?: string }>;
  variant?: ResourceActionVariant;
  onClick: (row: T) => void | Promise<void>;
  hidden?: boolean | ((row: T) => boolean);
  disabled?: boolean | ((row: T) => boolean);
  confirm?: ResourceActionConfirmConfig<T>;
};

export type ResourceFieldConfig<T = BaseRecord> = {
  name: keyof T & string;
  label: string;
  formLabel?: FieldStringResolver<T>;
  header?: string;
  accessorKey?: string;
  description?: string;
  placeholder?: string;
  type: ResourceFieldType;
  list?: boolean;
  listHidden?: boolean;
  show?: boolean;
  form?: boolean;
  order?: number;
  section?: string;
  colSpan?: 1 | 2 | "full";
  className?: string;
  sortable?: boolean;
  filterable?: boolean;
  searchable?: boolean;
  filterType?: ColumnFilterType;
  align?: ColumnAlignment;
  width?: string | number;
  format?: ColumnFormatOptions | ((value: unknown, row: T) => string);
  cell?: (context: ResourceColumnCellContext<T>) => ReactNode;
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
  itemDefaultValue?: Record<string, unknown> | (() => Record<string, unknown>);
  fields?: ResourceFieldConfig<Record<string, unknown>>[];
  validate?: FieldValidator<T>;
  component?: ComponentType<CustomFieldProps>;
  componentProps?: Record<string, unknown>;
  showComponent?: ComponentType<ResourceShowFieldProps<T>>;
  renderShow?: (context: ResourceShowFieldProps<T>) => ReactNode;
};

export type ResourceIdType = "string" | "number" | "uuid";

export interface ResourceCapabilities {
  readonly list: boolean;
  readonly show: boolean;
  readonly create: boolean;
  readonly update: boolean;
  readonly delete: boolean;
}

export type ResourceConfig<T extends BaseRecord = BaseRecord> = {
  name: string;
  label: string;
  readonly capabilities?: Partial<ResourceCapabilities>;
  primaryKey: keyof T & string;
  group?: string;
  hideInNav?: boolean;
  navOrder?: number;
  idType?: ResourceIdType;
  fields: ResourceFieldConfig<T>[];
  columns?: ResourceColumnConfig<T>[];
  actions?: ResourceActionConfig<T>[];
  sections?: ResourceFormSection[];
  defaultValues?: Partial<T>;
  validate?: FormValidator<T>;
  schemas: {
    create: ResourceTypeboxSchema;
    update: ResourceTypeboxSchema;
  };
};
