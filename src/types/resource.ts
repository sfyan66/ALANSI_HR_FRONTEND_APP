import type { BaseRecord } from "@refinedev/core";
import type { ComponentType } from "react";
import type { TObject } from "@sinclair/typebox";

export type ResourceTypeboxSchema = TObject;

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
  | "custom";

export type CustomFieldProps = {
  label: string;
  value: unknown;
  onChange: (value: unknown) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
};

export type ResourceFieldConfig<T = BaseRecord> = {
  name: keyof T & string;
  label: string;
  type: ResourceFieldType;
  list?: boolean;
  show?: boolean;
  form?: boolean;
  sortable?: boolean;
  filterable?: boolean;
  required?: boolean;
  options?: { label: string; value: string | number }[];
  loadOptions?: (search: string) => Promise<{ label: string; value: string }[]>;
  component?: ComponentType<CustomFieldProps>;
  componentProps?: Record<string, unknown>;
};

export type ResourceConfig<T extends BaseRecord = BaseRecord> = {
  name: string;
  label: string;
  primaryKey: keyof T & string;
  fields: ResourceFieldConfig<T>[];
  schemas: {
    create: ResourceTypeboxSchema;
    update: ResourceTypeboxSchema;
  };
};
