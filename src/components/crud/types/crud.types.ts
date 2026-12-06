import type {
  BaseKey,
  BaseRecord,
  CrudFilter,
  CrudSort,
} from "@refinedev/core";
import type { ComponentType, ReactNode } from "react";
import type { DefaultValues } from "react-hook-form";
import type {
  ResourceActionConfig,
  ResourceColumnConfig,
  ResourceConfig,
  ResourceShowFieldProps,
} from "@/types/resource";

export type ResourceTargetProps<T extends BaseRecord = BaseRecord> = {
  resource?: ResourceConfig<T>;
  resourceName?: string;
};

export type CrudRedirectTarget = "list" | "show" | "edit" | false;

export type ResourceRouteAction = "list" | "create" | "show" | "edit";

export type ResourceListProps<T extends BaseRecord = BaseRecord> =
  ResourceTargetProps<T> & {
    basePath?: string;
    title?: string;
    description?: string;
    createLabel?: string;
    hideCreate?: boolean;
    columns?: ResourceColumnConfig<T>[];
    actions?: ResourceActionConfig<T>[];
    globalSearchField?: string;
    enableGlobalSearch?: boolean;
    searchPlaceholder?: string;
    permanentFilters?: CrudFilter[];
    initialSorters?: CrudSort[];
    syncWithLocation?: boolean;
    pageSize?: number;
    pageSizeOptions?: number[];
    enableColumnVisibility?: boolean;
    enableRowSelection?: boolean;
    renderBulkActions?: (
      selectedRows: T[],
      clearSelection: () => void,
    ) => ReactNode;
    onCreate?: () => void;
    onView?: (row: T) => void;
    onEdit?: (row: T) => void;
    onDeleteSuccess?: (row: T) => void;
    onDeleteError?: (error: unknown, row: T) => void;
    deleteConfirmTitle?: string;
    deleteConfirmDescription?: string | ((row: T) => string);
    toolbarActions?: ReactNode;
    headerActions?: ReactNode;
    emptyTitle?: string;
    emptyDescription?: string;
    className?: string;
  };

export type ResourceCreateProps<T extends BaseRecord = BaseRecord> =
  ResourceTargetProps<T> & {
    basePath?: string;
    title?: string;
    description?: string;
    defaultValues?: DefaultValues<T>;
    columns?: 1 | 2;
    redirectTo?: CrudRedirectTarget;
    onSuccess?: (record: T) => void;
    onError?: (error: unknown) => void;
    onCancel?: () => void;
    submitLabel?: string;
    cancelLabel?: string;
    showReset?: boolean;
    headerActions?: ReactNode;
    className?: string;
  };

export type ResourceEditProps<T extends BaseRecord = BaseRecord> =
  ResourceTargetProps<T> & {
    id: BaseKey;
    basePath?: string;
    title?: string;
    description?: string;
    columns?: 1 | 2;
    redirectTo?: Exclude<CrudRedirectTarget, "edit">;
    enableDelete?: boolean;
    onSuccess?: (record: T) => void;
    onError?: (error: unknown) => void;
    onDeleteSuccess?: () => void;
    onCancel?: () => void;
    submitLabel?: string;
    cancelLabel?: string;
    showReset?: boolean;
    headerActions?: ReactNode;
    className?: string;
  };

export type ResourceShowProps<T extends BaseRecord = BaseRecord> =
  ResourceTargetProps<T> & {
    id: BaseKey;
    basePath?: string;
    title?: string;
    description?: string;
    columns?: 1 | 2;
    customFields?: Partial<
      Record<keyof T & string, ComponentType<ResourceShowFieldProps<T>>>
    >;
    renderField?: (context: ResourceShowFieldProps<T>) => ReactNode;
    enableEdit?: boolean;
    enableDelete?: boolean;
    onBack?: () => void;
    onEdit?: (record: T) => void;
    onDeleteSuccess?: () => void;
    headerActions?: ReactNode;
    className?: string;
  };
