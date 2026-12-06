"use client";

import { type BaseRecord, useGo } from "@refinedev/core";
import { useCallback } from "react";
import { ResourceForm } from "@/components/forms";
import { extractFormSubmissionError } from "@/lib/form/map-api-errors-to-form";
import { cn } from "@/lib/utils";
import { ResourceDeleteButton } from "./components/resource-delete-button";
import { ResourceErrorState } from "./components/resource-error-state";
import { ResourcePageHeader } from "./components/resource-page-header";
import { resolveResourceConfig } from "./helpers/resolve-resource-config";
import { resolveResourceRoute } from "./helpers/resolve-resource-route";
import { useResourceEdit } from "./hooks/use-resource-edit";
import type { ResourceEditProps } from "./types/crud.types";

export const ResourceEdit = <T extends BaseRecord = BaseRecord>({
  resource,
  resourceName,
  id,
  basePath = "",
  title,
  description,
  columns = 1,
  redirectTo = "list",
  enableDelete = true,
  onSuccess,
  onError,
  onDeleteSuccess,
  onCancel,
  submitLabel,
  cancelLabel,
  showReset,
  headerActions,
  className,
}: ResourceEditProps<T>) => {
  const go = useGo();
  const config = resolveResourceConfig<T>(resource, resourceName);

  const {
    record,
    isLoading,
    isError,
    loadError,
    refetch,
    updateRecord,
    isUpdating,
    updateError,
  } = useResourceEdit<T>({
    resource: config,
    id,
    basePath,
    redirectTo,
    onSuccess,
    onError,
  });

  const handleCancel = useCallback(() => {
    if (onCancel) {
      onCancel();
      return;
    }

    if (!config) return;

    go({
      to: resolveResourceRoute(config.name, "list", undefined, basePath),
    });
  }, [onCancel, config, go, basePath]);

  const handleDeleteSuccess = useCallback(() => {
    if (onDeleteSuccess) {
      onDeleteSuccess();
      return;
    }

    if (!config) return;

    go({
      to: resolveResourceRoute(config.name, "list", undefined, basePath),
    });
  }, [onDeleteSuccess, config, go, basePath]);

  if (!config) {
    return (
      <ResourceErrorState
        title="Resource not found"
        message={
          resourceName
            ? `No resource configuration is registered for "${resourceName}".`
            : "A resource configuration or resourceName prop is required."
        }
        className={className}
      />
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      <ResourcePageHeader
        title={title ?? `Edit ${config.label}`}
        description={description}
        onBack={handleCancel}
        backLabel={`Back to ${config.label}`}
        actions={
          <>
            {headerActions}
            {enableDelete && record && (
              <ResourceDeleteButton
                resource={config}
                id={id}
                onSuccess={handleDeleteSuccess}
              />
            )}
          </>
        }
      />

      {isError ? (
        <ResourceErrorState
          title={`Failed to load ${config.label}`}
          message={
            extractFormSubmissionError(loadError) ??
            "An error occurred while loading this record."
          }
          onRetry={() => {
            void refetch();
          }}
          onBack={handleCancel}
        />
      ) : !isLoading && !record ? (
        <ResourceErrorState
          title="Record not found"
          message={`No ${config.label} record was found with ID "${String(id)}".`}
          onBack={handleCancel}
        />
      ) : (
        <div className="rounded-lg border bg-card p-6">
          <ResourceForm<T>
            resource={config}
            mode="edit"
            initialValues={record}
            isLoading={isLoading}
            isSubmitting={isUpdating}
            serverError={updateError}
            columns={columns}
            onSubmit={updateRecord}
            onCancel={handleCancel}
            submitLabel={submitLabel}
            cancelLabel={cancelLabel}
            showReset={showReset}
          />
        </div>
      )}
    </div>
  );
};
