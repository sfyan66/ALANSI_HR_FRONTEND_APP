"use client";

import type { BaseRecord } from "@refinedev/core";
import { useEffect, useMemo, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { FieldRenderer } from "@/components/fields/field-renderer";
import type { FieldOption } from "@/components/fields/selection/types";
import {
  resolveFieldOptions,
  resolveFieldPredicate,
  resolveFieldString,
} from "@/lib/form/form-defaults";
import { cn } from "@/lib/utils";
import type { FormMode, ResourceFieldConfig } from "@/types/resource";
import { ArrayFieldRenderer } from "./array-field-renderer";
import { SectionFieldRenderer } from "./section-field-renderer";

export type FieldNodeRendererProps<T extends BaseRecord = BaseRecord> = {
  field: ResourceFieldConfig<T>;
  namePrefix?: string;
  formValues: Record<string, unknown>;
  mode: FormMode;
  formDisabled: boolean;
  gridColumns?: 1 | 2;
};

const getSpanClass = (
  field: ResourceFieldConfig<BaseRecord>,
  gridColumns: 1 | 2,
): string => {
  if (gridColumns !== 2) return "";

  if (
    field.colSpan === "full" ||
    field.colSpan === 2 ||
    field.type === "array" ||
    field.type === "object" ||
    field.type === "textarea"
  ) {
    return "md:col-span-2";
  }

  return "";
};

export const FieldNodeRenderer = <T extends BaseRecord = BaseRecord>({
  field,
  namePrefix,
  formValues,
  mode,
  formDisabled,
  gridColumns = 1,
}: FieldNodeRendererProps<T>) => {
  const { register, setValue, getValues } = useFormContext();
  const fieldPath = namePrefix ? `${namePrefix}.${field.name}` : field.name;

  const context = useMemo(
    () => ({
      mode,
      values: formValues as Partial<T>,
    }),
    [mode, formValues],
  );

  const isVisible = resolveFieldPredicate(field.visible, context, true);
  const isHidden = resolveFieldPredicate(field.hidden, context, false);
  const isDisabled =
    formDisabled || resolveFieldPredicate(field.disabled, context, false);
  const isRequired = resolveFieldPredicate(field.required, context, false);
  const resolvedLabel = resolveFieldString(
    field.formLabel ?? field.label,
    context,
    field.label,
  );

  // Track dependency values for reactive side effects and memoized async loaders.
  const dependencyKey = useMemo(() => {
    if (!field.dependsOn?.length) return "";
    return JSON.stringify(
      field.dependsOn.map((dep) => formValues?.[dep] ?? null),
    );
  }, [field.dependsOn, formValues]);

  const isFirstRenderRef = useRef(true);
  const previousDepKeyRef = useRef(dependencyKey);

  useEffect(() => {
    if (!field.dependsOn?.length || !field.onDependencyChange) return;

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      previousDepKeyRef.current = dependencyKey;
      return;
    }

    if (previousDepKeyRef.current !== dependencyKey) {
      previousDepKeyRef.current = dependencyKey;
      field.onDependencyChange(formValues as Partial<T>, {
        setValue: (targetName, nextValue) =>
          setValue(targetName, nextValue, {
            shouldDirty: true,
            shouldValidate: false,
          }),
      });
    }
  }, [dependencyKey, field, formValues, setValue]);

  const memoizedLoadOptions = useMemo(() => {
    if (!field.loadOptions) return undefined;
    const loader = field.loadOptions;
    // dependencyKey ensures AsyncRelationField re-fetches only when dependencies change.
    void dependencyKey;
    return (search: string) =>
      loader(search, getValues() as Partial<T>);
  }, [field.loadOptions, dependencyKey, getValues]);

  if (!isVisible) {
    return null;
  }

  if (isHidden) {
    return <input type="hidden" {...register(fieldPath)} />;
  }

  const spanClass = getSpanClass(
    field as unknown as ResourceFieldConfig<BaseRecord>,
    gridColumns,
  );

  if (field.type === "array") {
    return (
      <div className={cn(spanClass)}>
        <ArrayFieldRenderer
          field={field as unknown as ResourceFieldConfig<BaseRecord>}
          fieldPath={fieldPath}
          label={resolvedLabel}
          required={isRequired}
          disabled={isDisabled}
          formValues={formValues}
          mode={mode}
        />
      </div>
    );
  }

  if (field.type === "object") {
    return (
      <div className={cn(spanClass)}>
        <SectionFieldRenderer
          field={field as unknown as ResourceFieldConfig<BaseRecord>}
          fieldPath={fieldPath}
          label={resolvedLabel}
          disabled={isDisabled}
          formValues={formValues}
          mode={mode}
        />
      </div>
    );
  }

  const resolvedOptions: FieldOption[] = resolveFieldOptions(
    field.options,
    context,
  ).map((option) => ({
    label: option.label,
    value: String(option.value),
    disabled: option.disabled,
  }));

  return (
    <div className={cn(spanClass)}>
      <FieldRenderer
        field={field}
        namePrefix={namePrefix}
        disabled={isDisabled}
        required={isRequired}
        label={resolvedLabel}
        options={resolvedOptions}
        loadOptions={memoizedLoadOptions}
        formValues={formValues}
        mode={mode}
      />
    </div>
  );
};
