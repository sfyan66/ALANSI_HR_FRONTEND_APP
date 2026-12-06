"use client";

import type { BaseRecord } from "@refinedev/core";
import type { ComponentType, ReactNode } from "react";
import { FormattedCell } from "@/components/tables/components/formatted-cell";
import type {
  ResourceFieldConfig,
  ResourceShowFieldProps,
} from "@/types/resource";
import { mapFieldToColumnConfig } from "../helpers/map-field-to-column-config";

type ResourceShowFieldValueProps<T extends BaseRecord = BaseRecord> = {
  field: ResourceFieldConfig<T>;
  value: unknown;
  record: T;
  customFields?: Partial<
    Record<keyof T & string, ComponentType<ResourceShowFieldProps<T>>>
  >;
  renderField?: (context: ResourceShowFieldProps<T>) => ReactNode;
};

export const ResourceShowFieldValue = <T extends BaseRecord = BaseRecord>({
  field,
  value,
  record,
  customFields,
  renderField,
}: ResourceShowFieldValueProps<T>) => {
  const CustomPropComponent:
    | ComponentType<ResourceShowFieldProps<T>>
    | undefined = customFields?.[field.name];
  if (CustomPropComponent) {
    return <CustomPropComponent field={field} value={value} record={record} />;
  }

  if (renderField) {
    const rendered = renderField({ field, value, record });
    if (rendered !== undefined) {
      return <>{rendered}</>;
    }
  }

  if (field.showComponent) {
    const ShowComponent = field.showComponent;
    return <ShowComponent field={field} value={value} record={record} />;
  }

  if (field.renderShow) {
    return <>{field.renderShow({ field, value, record })}</>;
  }

  if (field.type === "password") {
    return value ? (
      <span className="font-mono text-muted-foreground">••••••••</span>
    ) : (
      <span className="text-muted-foreground">—</span>
    );
  }

  if (field.type === "object" && field.fields?.length) {
    const objectValue =
      typeof value === "object" && value !== null && !Array.isArray(value)
        ? (value as Record<string, unknown>)
        : null;

    if (!objectValue) {
      return <span className="text-muted-foreground">—</span>;
    }

    return (
      <div className="grid grid-cols-1 gap-3 rounded-md border bg-muted/20 p-3 sm:grid-cols-2">
        {field.fields
          .filter((subField) => subField.show !== false)
          .map((subField) => (
            <div key={subField.name} className="space-y-1">
              <div className="text-xs font-medium text-muted-foreground">
                {subField.label}
              </div>
              <div className="text-sm">
                <ResourceShowFieldValue
                  field={subField}
                  value={objectValue[subField.name]}
                  record={objectValue}
                />
              </div>
            </div>
          ))}
      </div>
    );
  }

  if (field.type === "array") {
    const items = Array.isArray(value) ? value : [];
    if (items.length === 0) {
      return <span className="text-muted-foreground">—</span>;
    }

    if (field.itemFields?.length) {
      return (
        <div className="space-y-2">
          {items.map((item, index) => {
            const itemRecord =
              typeof item === "object" && item !== null
                ? (item as Record<string, unknown>)
                : {};

            return (
              <div
                key={index}
                className="grid grid-cols-1 gap-3 rounded-md border bg-muted/20 p-3 sm:grid-cols-2"
              >
                {field.itemFields!
                  .filter((subField) => subField.show !== false)
                  .map((subField) => (
                    <div key={subField.name} className="space-y-1">
                      <div className="text-xs font-medium text-muted-foreground">
                        {subField.label}
                      </div>
                      <div className="text-sm">
                        <ResourceShowFieldValue
                          field={subField}
                          value={itemRecord[subField.name]}
                          record={itemRecord}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            );
          })}
        </div>
      );
    }
  }

  const columnConfig = mapFieldToColumnConfig(field, record);

  return (
    <FormattedCell value={value} row={record} column={columnConfig} />
  );
};
