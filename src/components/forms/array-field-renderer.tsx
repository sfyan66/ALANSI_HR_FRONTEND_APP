"use client";

import type { BaseRecord } from "@refinedev/core";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  extractFieldDefaultValues,
  getSortedFormFields,
} from "@/lib/form/form-defaults";
import { cn } from "@/lib/utils";
import type { FormMode, ResourceFieldConfig } from "@/types/resource";
import { FieldNodeRenderer } from "./resource-field-node";

type ArrayFieldRendererProps = {
  field: ResourceFieldConfig<BaseRecord>;
  fieldPath: string;
  label: string;
  required?: boolean;
  disabled?: boolean;
  formValues: Record<string, unknown>;
  mode: FormMode;
};

const getErrorMessageAtPath = (
  errors: Record<string, unknown>,
  path: string,
): string | undefined => {
  const keys = path.split(".").filter(Boolean);
  let current: unknown = errors;

  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }

  if (
    current &&
    typeof current === "object" &&
    "message" in current &&
    typeof (current as { message?: unknown }).message === "string"
  ) {
    return (current as { message: string }).message;
  }

  // RHF stores root array errors under `.root` in some versions.
  if (
    current &&
    typeof current === "object" &&
    "root" in current &&
    (current as { root?: { message?: unknown } }).root?.message
  ) {
    return String((current as { root: { message: unknown } }).root.message);
  }

  return undefined;
};

export const ArrayFieldRenderer = ({
  field,
  fieldPath,
  label,
  required,
  disabled = false,
  formValues,
  mode,
}: ArrayFieldRendererProps) => {
  const { control, formState } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldPath,
  });

  const sortedItemFields = getSortedFormFields(field.itemFields ?? []);
  const arrayError = getErrorMessageAtPath(
    formState.errors as Record<string, unknown>,
    fieldPath,
  );

  const minItems = field.minItems ?? 0;
  const maxItems = field.maxItems;
  const canAdd = !disabled && (maxItems === undefined || fields.length < maxItems);
  const canRemove = !disabled && fields.length > minItems;

  const handleAdd = () => {
    if (!canAdd) return;

    const itemBaseDefaults = extractFieldDefaultValues(sortedItemFields);
    const configuredDefault =
      typeof field.itemDefaultValue === "function"
        ? field.itemDefaultValue()
        : field.itemDefaultValue;

    append({
      ...itemBaseDefaults,
      ...configuredDefault,
    });
  };

  const itemTitle = field.itemLabel ?? "Item";
  const addButtonLabel = field.addLabel ?? `Add ${itemTitle}`;

  return (
    <div className={cn("space-y-3", field.className)}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <Label>
            {label}
            {required && <span className="text-destructive"> *</span>}
          </Label>
          {field.description && (
            <p className="text-[0.8rem] text-muted-foreground">
              {field.description}
            </p>
          )}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAdd}
          disabled={!canAdd}
        >
          <Plus className="size-4" />
          {addButtonLabel}
        </Button>
      </div>

      {fields.length === 0 ? (
        <div className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
          {field.emptyMessage ?? `No ${itemTitle.toLowerCase()}s added yet.`}
        </div>
      ) : (
        <div className="space-y-3">
          {fields.map((item, index) => (
            <div
              key={item.id}
              className="rounded-lg border bg-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 border-b pb-2">
                <span className="text-sm font-medium">
                  {itemTitle} #{index + 1}
                </span>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => remove(index)}
                  disabled={!canRemove}
                  aria-label={`Remove ${itemTitle} ${index + 1}`}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {sortedItemFields.map((subField) => (
                  <FieldNodeRenderer
                    key={`${item.id}-${subField.name}`}
                    field={subField}
                    namePrefix={`${fieldPath}.${index}`}
                    formValues={formValues}
                    mode={mode}
                    formDisabled={disabled}
                    gridColumns={2}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {arrayError && (
        <p className="text-sm text-destructive">{arrayError}</p>
      )}
    </div>
  );
};
