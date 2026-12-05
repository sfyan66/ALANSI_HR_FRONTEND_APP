import type { BaseRecord } from "@refinedev/core";
import type {
  ColumnFiltersState,
  PaginationState,
  Row,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import type { ReactNode } from "react";
import type {
  ResourceActionConfig,
  ResourceColumnConfig,
  ResourceConfig,
} from "@/types/resource";

export type ResourceTableColumnMeta<T extends BaseRecord = BaseRecord> = {
  kind: "select" | "actions" | "data";
  columnConfig?: ResourceColumnConfig<T>;
};

export type PendingConfirmAction = {
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  variant: "default" | "destructive";
  onConfirm: () => void | Promise<void>;
};

export type ResourceTableProps<T extends BaseRecord = BaseRecord> = {
  resource: ResourceConfig<T>;
  data: T[];
  columns?: ResourceColumnConfig<T>[];
  total?: number;
  isLoading?: boolean;
  isFetching?: boolean;
  getRowId?: (row: T, index: number) => string;

  // Pagination
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;
  manualPagination?: boolean;
  pageSizeOptions?: number[];

  // Sorting
  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  manualSorting?: boolean;

  // Filtering & Global Search
  columnFilters?: ColumnFiltersState;
  onColumnFiltersChange?: (filters: ColumnFiltersState) => void;
  manualFiltering?: boolean;
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
  enableGlobalSearch?: boolean;
  searchPlaceholder?: string;
  searchDebounceMs?: number;

  // Column Visibility
  enableColumnVisibility?: boolean;
  columnVisibility?: VisibilityState;
  onColumnVisibilityChange?: (visibility: VisibilityState) => void;

  // Row Selection
  enableRowSelection?: boolean | ((row: Row<T>) => boolean);
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (
    selection: RowSelectionState,
    selectedRows: T[],
  ) => void;
  renderBulkActions?: (
    selectedRows: T[],
    clearSelection: () => void,
  ) => ReactNode;

  // Actions & Empty / Row states
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void | Promise<void>;
  actions?: ResourceActionConfig<T>[];
  deleteConfirmTitle?: string;
  deleteConfirmDescription?: string | ((row: T) => string);
  onRowClick?: (row: T) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyState?: ReactNode;
  toolbarActions?: ReactNode;
  className?: string;
};

export type UseResourceTableOptions<T extends BaseRecord = BaseRecord> = {
  resource: ResourceConfig<T>;
  data: T[];
  columns?: ResourceColumnConfig<T>[];
  total?: number;
  getRowId?: (row: T, index: number) => string;
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;
  manualPagination?: boolean;
  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  manualSorting?: boolean;
  columnFilters?: ColumnFiltersState;
  onColumnFiltersChange?: (filters: ColumnFiltersState) => void;
  manualFiltering?: boolean;
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
  columnVisibility?: VisibilityState;
  onColumnVisibilityChange?: (visibility: VisibilityState) => void;
  enableRowSelection?: boolean | ((row: Row<T>) => boolean);
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (
    selection: RowSelectionState,
    selectedRows: T[],
  ) => void;
  hasActionsColumn: boolean;
};
