"use client";

import { type BaseRecord, useGo } from "@refinedev/core";
import { Pencil } from "lucide-react";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { extractFormSubmissionError } from "@/lib/form/map-api-errors-to-form";
import { cn } from "@/lib/utils";
import { ResourceDeleteButton } from "./components/resource-delete-button";
import { ResourceErrorState } from "./components/resource-error-state";
import { ResourcePageHeader } from "./components/resource-page-header";
import { ResourceShowFields } from "./components/resource-show-fields";
import { ResourceShowSkeleton } from "./components/resource-show-skeleton";
import { resolveRecordId } from "./helpers/resolve-record-id";
import { resolveResourceConfig } from "./helpers/resolve-resource-config";
import { resolveResourceRoute } from "./helpers/resolve-resource-route";
import { useResourceShow } from "./hooks/use-resource-show";
import type { ResourceShowProps } from "./types/crud.types";

export const ResourceShow = <T extends BaseRecord = BaseRecord>({
  resource,
  resourceName,
  id,
  basePath = "",
  title,
  description,
  columns = 2,
  customFields,
  renderField,
  enableEdit = true,
  enableDelete = true,
  onBack,
  onEdit,
  onDeleteSuccess,
  headerActions,
  className,
}: ResourceShowProps<T>) => {
  const go = useGo();
  const config = resolveResourceConfig<T>(resource, resourceName);

  const { record, isLoading, isError, error, refetch } = useResourceShow<T>({
    resource: config,
    id,
  });

  const handleBack = useCallback(() => {
    if (onBack) {
      onBack();
      return;
    }

    if (!config) return;

    go({
      to: resolveResourceRoute(config.name, "list", undefined, basePath),
    });
  }, [onBack, config, go, basePath]);

  const handleEdit = useCallback(() => {
    if (!config || !record) return;

    if (onEdit) {
      onEdit(record);
      return;
    }

    const recordId = resolveRecordId(record, config.primaryKey) ?? id;
    go({
      to: resolveResourceRoute(config.name, "edit", recordId, basePath),
    });
  }, [config, record, onEdit, id, go, basePath]);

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
        title={title ?? `${config.label} Details`}
        description={description}
        onBack={handleBack}
        backLabel={`Back to ${config.label}`}
        actions={
          <>
            {headerActions}
            {enableEdit && record && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleEdit}
              >
                <Pencil className="size-4" />
                <span>Edit</span>
              </Button>
            )}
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

      {isLoading ? (
        <ResourceShowSkeleton
          fieldsCount={config.fields.filter((f) => f.show !== false).length}
          columns={columns}
        />
      ) : isError ? (
        <ResourceErrorState
          title={`Failed to load ${config.label}`}
          message={
            extractFormSubmissionError(error) ??
            "An error occurred while loading this record."
          }
          onRetry={() => {
            void refetch();
          }}
          onBack={handleBack}
        />
      ) : !record ? (
        <ResourceErrorState
          title="Record not found"
          message={`No ${config.label} record was found with ID "${String(id)}".`}
          onBack={handleBack}
        />
      ) : (
        <ResourceShowFields<T>
          resource={config}
          record={record}
          columns={columns}
          customFields={customFields}
          renderField={renderField}
        />
      )}
    </div>
  );
};
