"use client";

import type { BaseRecord } from "@refinedev/core";
import { AlertCircle, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
} from "react-hook-form";
import { Button } from "@/components/ui/button";
import { createAjvResolver } from "@/lib/form/create-ajv-resolver";
import { buildResourceDefaultValues } from "@/lib/form/form-defaults";
import {
  applyApiErrorsToForm,
  extractFormSubmissionError,
} from "@/lib/form/map-api-errors-to-form";
import { cn } from "@/lib/utils";
import type {
  FormMode,
  FormValidator,
  ResourceConfig,
  ResourceTypeboxSchema,
} from "@/types/resource";
import { FormSkeleton } from "./form-skeleton";
import { ResourceFormFields } from "./resource-form-fields";

export type ResourceFormActionsContext = {
  isSubmitting: boolean;
  isDirty: boolean;
  isValid: boolean;
  reset: () => void;
};

export type ResourceFormProps<T extends BaseRecord & FieldValues = BaseRecord> =
  {
    resource: ResourceConfig<T>;
    mode?: FormMode;
    schema?: ResourceTypeboxSchema;
    defaultValues?: DefaultValues<T>;
    initialValues?: Partial<T>;
    onSubmit: (values: T) => void | Promise<void>;
    onCancel?: () => void;
    isLoading?: boolean;
    isSubmitting?: boolean;
    disabled?: boolean;
    columns?: 1 | 2;
    validate?: FormValidator<T>;
    serverError?: unknown;
    submitLabel?: string;
    cancelLabel?: string;
    showReset?: boolean;
    resetLabel?: string;
    renderActions?: (context: ResourceFormActionsContext) => ReactNode;
    className?: string;
  };

export const ResourceForm = <T extends BaseRecord & FieldValues = BaseRecord>({
  resource,
  mode = "create",
  schema,
  defaultValues,
  initialValues,
  onSubmit,
  onCancel,
  isLoading = false,
  isSubmitting = false,
  disabled = false,
  columns = 1,
  validate,
  serverError,
  submitLabel,
  cancelLabel = "Cancel",
  showReset = false,
  resetLabel = "Reset",
  renderActions,
  className,
}: ResourceFormProps<T>) => {
  const [submissionErrorState, setSubmissionErrorState] = useState<{
    message: string;
    defaults: DefaultValues<T>;
  } | null>(null);

  const activeSchema =
    schema ??
    (mode === "edit" ? resource.schemas.update : resource.schemas.create);

  const resolvedDefaults = useMemo(
    () =>
      buildResourceDefaultValues<T>(
        resource,
        defaultValues as Partial<T> | undefined,
        initialValues,
      ),
    [resource, defaultValues, initialValues],
  );

  const combinedValidator = useMemo<FormValidator<T> | undefined>(() => {
    const resourceValidate = resource.validate;
    if (!resourceValidate && !validate) return undefined;

    return async (values, context) => {
      const resourceErrors = resourceValidate
        ? await resourceValidate(values, context)
        : undefined;
      const propErrors = validate ? await validate(values, context) : undefined;

      if (!resourceErrors && !propErrors) return undefined;

      return {
        ...resourceErrors,
        ...propErrors,
      };
    };
  }, [resource.validate, validate]);

  const resolver = useMemo(
    () =>
      createAjvResolver<T>(activeSchema, {
        mode,
        fields: resource.fields,
        validate: combinedValidator,
      }),
    [activeSchema, mode, resource.fields, combinedValidator],
  );

  const methods = useForm<T>({
    resolver,
    defaultValues: resolvedDefaults,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting: rhfSubmitting, isDirty, isValid, errors },
  } = methods;

  // Synchronize form values when initialValues or resource defaults change (e.g., async edit load).
  useEffect(() => {
    reset(resolvedDefaults);
  }, [resolvedDefaults, reset]);

  // Map external server validation errors onto RHF fields.
  useEffect(() => {
    if (!serverError) return;
    applyApiErrorsToForm<T>(serverError, setError);
  }, [serverError, setError]);

  const submissionError =
    submissionErrorState && submissionErrorState.defaults === resolvedDefaults
      ? submissionErrorState.message
      : null;
  const externalServerError = extractFormSubmissionError(serverError);

  const effectiveSubmitting = isSubmitting || rhfSubmitting;
  const effectiveDisabled = disabled || effectiveSubmitting;

  const formFieldsCount = useMemo(
    () => resource.fields.filter((field) => field.form !== false).length,
    [resource.fields],
  );

  if (isLoading) {
    return (
      <FormSkeleton
        fieldsCount={formFieldsCount}
        columns={columns}
        className={className}
      />
    );
  }

  const rootErrorMessage =
    errors.root?.message && typeof errors.root.message === "string"
      ? errors.root.message
      : null;

  const bannerMessage =
    submissionError ?? externalServerError ?? rootErrorMessage;

  const handleFormSubmit = handleSubmit(async (values) => {
    setSubmissionErrorState(null);

    try {
      await onSubmit(values);
    } catch (error) {
      const message = applyApiErrorsToForm<T>(error, setError);
      if (message) {
        setSubmissionErrorState({ message, defaults: resolvedDefaults });
      }
    }
  });

  const resolvedSubmitLabel =
    submitLabel ?? (mode === "edit" ? "Save Changes" : "Create");

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleFormSubmit}
        noValidate
        className={cn("space-y-6", className)}
      >
        {bannerMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{bannerMessage}</span>
          </div>
        )}

        <ResourceFormFields
          resource={resource}
          mode={mode}
          disabled={effectiveDisabled}
          columns={columns}
        />

        {renderActions ? (
          renderActions({
            isSubmitting: effectiveSubmitting,
            isDirty,
            isValid,
            reset: () => {
              setSubmissionErrorState(null);
              reset(resolvedDefaults);
            },
          })
        ) : (
          <div className="flex flex-wrap items-center justify-end gap-2">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={effectiveSubmitting}
              >
                {cancelLabel}
              </Button>
            )}

            {showReset && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setSubmissionErrorState(null);
                  reset(resolvedDefaults);
                }}
                disabled={effectiveDisabled || !isDirty}
              >
                {resetLabel}
              </Button>
            )}

            <Button type="submit" disabled={effectiveDisabled}>
              {effectiveSubmitting && (
                <Loader2 className="size-4 animate-spin" />
              )}
              {resolvedSubmitLabel}
            </Button>
          </div>
        )}
      </form>
    </FormProvider>
  );
};
