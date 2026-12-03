import type { BaseRecord } from "@refinedev/core";
import { TObject } from "@sinclair/typebox";

export type ResourceField<T = BaseRecord> = {
  name: keyof T & string;
  label: string;
  type: "text" | "number" | "date" | "boolean" | "select";
  list?: boolean;
  show?: boolean;
  form?: boolean;
  sortable?: boolean;
  filterable?: boolean;
  required?: boolean;
  options?: { label: string; value: string | number }[];
};

export type ResourceTypeboxSchema = TObject;

export type ResourceConfig<T extends BaseRecord = BaseRecord> = {
  name: string;
  label: string;
  primaryKey: keyof T & string;
  fields: ResourceField<T>[];
  schemas: {
    create: ResourceTypeboxSchema;
    update: ResourceTypeboxSchema;
  };
};
