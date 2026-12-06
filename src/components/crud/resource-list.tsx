"use client";

import { type BaseRecord, useGo } from "@refinedev/core";
import { Plus } from "lucide-react";
import { useCallback } from "react";
import { ResourceTable } from "@/components/tables";
import { Button } from "@/components/ui/button";
import { extractFormSubmissionError } from "@/lib/form/map-api-errors-to-form";
import { cn } from "@/lib/utils";
import { ResourceErrorState } from "./components/resource-error-state";
import { ResourcePageHeader } from "./components/resource-page-header";
import { resolveRecordId } from "./helpers/resolve-record-id";
import { resolveResourceConfig } from "./helpers/resolve-resource-config";
import { resolveResourceRoute } from "./helpers/resolve-resource-route";
import { useResourceList } from "./hooks/use-resource-list";
import type { ResourceListProps } from "./types/crud.types";

export const ResourceList = <T extends BaseRecord = BaseRecord>({
  resource,
  resourceName,
  basePath = "",
  title,
  description,
  createLabel,
  hideCreate = false,
  columns,
  actions,
  globalSearchField: explicitGlobalSearchField,
  enableGlobalSearch,
  searchPlaceholder,
  permanentFilters,
  initialSorters,
  syncWithLocation = false,
  pageSize,
  pageSizeOptions,
  enableColumnVisibility = true,
  enableRowSelection = false,
  renderBulkActions,
  onCreate,
  onView,
  onEdit,
  onDeleteSuccess,
  onDeleteError,
  deleteConfirmTitle,
  deleteConfirmDescription,
  toolbarActions,
  headerActions,
  emptyTitle,
  emptyDescription,
  className,
}: ResourceListProps<T>) => {
  const go = useGo();
  const config = resolveResourceConfig<T>(resource, resourceName);

  const {
    data,
    total,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
    globalSearchField,
    pagination,
    onPaginationChange,
    sorting,
    onSortingChange,
    columnFilters,
    onColumnFiltersChange,
    globalFilter,
    onGlobalFilterChange,
    onDeleteRow,
  } = useResourceList<T>({
    resource: config,
    columns,
    globalSearchField: explicitGlobalSearchField,
    permanentFilters,
    initialSorters,
    syncWithLocation,
    pageSize,
    onDeleteSuccess,
    onDeleteError,
  });

  const handleCreate = useCallback(() => {
    if (!config) return;
    if (onCreate) {
      onCreate();
      return;
    }

    go({
      to: resolveResourceRoute(config.name, "create", undefined, basePath),
    });
  }, [config, onCreate, go, basePath]);

  const handleView = useCallback(
    (row: T) => {
      if (!config) return;
      if (onView) {
        onView(row);
        return;
      }

      const id = resolveRecordId(row, config.primaryKey);
      if (id === undefined) return;

      go({
        to: resolveResourceRoute(config.name, "show", id, basePath),
      });
    },
    [config, onView, go, basePath],
  );

  const handleEdit = useCallback(
    (row: T) => {
      if (!config) return;
      if (onEdit) {
        onEdit(row);
        return;
      }

      const id = resolveRecordId(row, config.primaryKey);
      if (id === undefined) return;

      go({
        to: resolveResourceRoute(config.name, "edit", id, basePath),
      });
    },
    [config, onEdit, go, basePath],
  );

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

  const resolvedCreateLabel = createLabel ?? `Create ${config.label}`;
  const isSearchEnabled = enableGlobalSearch ?? Boolean(globalSearchField);

  return (
    <div className={cn("space-y-6", className)}>
      <ResourcePageHeader
        title={title ?? config.label}
        description={description}
        actions={
          <>
            {headerActions}
            {!hideCreate && (
              <Button type="button" onClick={handleCreate}>
                <Plus className="size-4" />
                <span>{resolvedCreateLabel}</span>
              </Button>
            )}
          </>
        }
      />

      {isError ? (
        <ResourceErrorState
          title={`Failed to load ${config.label}`}
          message={
            extractFormSubmissionError(error) ??
            "An error occurred while loading records."
          }
          onRetry={() => {
            void refetch();
          }}
        />
      ) : (
        <ResourceTable<T>
          resource={config}
          data={data}
          columns={columns}
          actions={actions}
          total={total}
          isLoading={isLoading}
          isFetching={isFetching}
          pagination={pagination}
          onPaginationChange={onPaginationChange}
          manualPagination
          pageSizeOptions={pageSizeOptions}
          sorting={sorting}
          onSortingChange={onSortingChange}
          manualSorting
          columnFilters={columnFilters}
          onColumnFiltersChange={onColumnFiltersChange}
          manualFiltering
          globalFilter={globalFilter}
          onGlobalFilterChange={onGlobalFilterChange}
          enableGlobalSearch={isSearchEnabled}
          searchPlaceholder={searchPlaceholder}
          enableColumnVisibility={enableColumnVisibility}
          enableRowSelection={enableRowSelection}
          renderBulkActions={renderBulkActions}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={onDeleteRow}
          deleteConfirmTitle={deleteConfirmTitle}
          deleteConfirmDescription={deleteConfirmDescription}
          toolbarActions={toolbarActions}
          emptyTitle={emptyTitle}
          emptyDescription={emptyDescription}
        />
      )}
    </div>
  );
};
