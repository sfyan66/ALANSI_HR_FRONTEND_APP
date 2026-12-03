import { request } from "../http-client";
import { buildQueryString, mapQueryParams } from "../query-mapper";
import type {
  BaseRecord,
  GetListParams,
  GetListResponse,
} from "@refinedev/core";

export const getList = async <TData extends BaseRecord = BaseRecord>({
  resource,
  pagination,
  sorters,
  filters,
}: GetListParams): Promise<GetListResponse<TData>> => {
  const params = mapQueryParams({
    pagination,
    sorters,
    filters,
  });

  const query = buildQueryString(params);

  const countQuery = `${query}${query ? "&" : "?"}__action=count`;

  const data = await request<TData[]>(`/${resource}${query}`);

  const countResult = await request<{ count: number }>(
    `/${resource}${countQuery}`,
  );

  return {
    data,
    total: countResult.count,
  };
};
