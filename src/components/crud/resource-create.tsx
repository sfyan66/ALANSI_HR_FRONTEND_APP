"use client";

import { type BaseRecord, useGo } from "@refinedev/core";
import { useCallback } from "react";
import { ResourceForm } from "@/components/forms";
import { cn } from "@/lib/utils";
import { ResourceErrorState } from "./components/resource-error-state";
import { ResourcePageHeader } from "./components/resource-page-header";
import { resolveResourceConfig } from "./helpers/resolve-resource-config";
import { resolveResourceRoute } from "./helpers/resolve-resource-route";
import { useResourceCreate } from "./hooks/use-resource-create";
import type { ResourceCreateProps } from "./types/crud.types";

export const ResourceCreate = <T extends BaseRecord = BaseRecord>({
  resource,
  resourceName,
  basePath = "",
  title,
  description,
  defaultValues,
  columns = 1,
  redirectTo = "list",
  onSuccess,
  onError,
  onCancel,
  submitLabel,
  cancelLabel,
  showReset,
  headerActions,
  className,
}: ResourceCreateProps<T>) => {
  const go = useGo();
  const config = resolveResourceConfig<T>(resource, resourceName);

  const { createRecord, isCreating, error } = useResourceCreate<T>({
    resource: config,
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
        title={title ?? `Create ${config.label}`}
        description={description}
        onBack={handleCancel}
        backLabel={`Back to ${config.label}`}
        actions={headerActions}
      />

      <div className="rounded-lg border bg-card p-6">
        <ResourceForm<T>
          resource={config}
          mode="create"
          defaultValues={defaultValues}
          columns={columns}
          onSubmit={createRecord}
          onCancel={handleCancel}
          isSubmitting={isCreating}
          serverError={error}
          submitLabel={submitLabel}
          cancelLabel={cancelLabel}
          showReset={showReset}
        />
      </div>
    </div>
  );
};
