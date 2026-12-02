export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};

export type PaginationParams = {
  page?: number;
  limit?: number;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type PaginatedResponse<T> = {
  items: T[];
  pagination: PaginationMeta;
};

export type SortDirection = "asc" | "desc";

export type SortParams<TField extends string = string> = {
  field: TField;
  direction: SortDirection;
};

export type FilterOperator =
  | "eq"
  | "neq"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "contains"
  | "startsWith"
  | "endsWith"
  | "in"
  | "notIn"
  | "isNull"
  | "isNotNull";

export type FilterCondition<TField extends string = string> = {
  field: TField;
  operator: FilterOperator;
  value?: unknown;
};

export type FilterLogic = "and" | "or";

export type FilterParams<TField extends string = string> = {
  logic?: FilterLogic;
  filters: FilterCondition<TField>[];
};

export type ListQueryParams<TField extends string = string> =
  PaginationParams & {
    sort?: SortParams<TField>[];
    filter?: FilterParams<TField>;
    search?: string;
  };

export type ApiError = {
  success: false;
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
  details?: unknown;
};

export type ApiErrorResponse = {
  error: ApiError;
};
