import type {
  BaseRecord,
  CreateParams,
  CreateResponse,
  DataProvider,
  DeleteOneParams,
  DeleteOneResponse,
  GetListParams,
  GetListResponse,
  GetOneParams,
  GetOneResponse,
  UpdateParams,
  UpdateResponse,
} from "@refinedev/core";
import { getApiUrl } from "./config";
import { request } from "./http-client";
import { mapQueryParams, buildQueryString } from "./query-mapper";

export type RemultCountResponse = {
  count: number;
};

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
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
  },

  getOne: async <TData extends BaseRecord = BaseRecord>({
    resource,
    id,
  }: GetOneParams): Promise<GetOneResponse<TData>> => {
    const data = await request<TData>(
      `/${resource}/${encodeURIComponent(String(id))}`,
    );

    return { data };
  },

  create: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    variables,
  }: CreateParams<TVariables>): Promise<CreateResponse<TData>> => {
    const data = await request<TData>(`/${resource}`, {
      method: "POST",
      body: JSON.stringify(variables),
    });

    return { data };
  },

  update: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    id,
    variables,
  }: UpdateParams<TVariables>): Promise<UpdateResponse<TData>> => {
    const data = await request<TData>(
      `/${resource}/${encodeURIComponent(String(id))}`,
      {
        method: "PUT",
        body: JSON.stringify(variables),
      },
    );

    return { data };
  },

  deleteOne: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    id,
  }: DeleteOneParams<TVariables>): Promise<DeleteOneResponse<TData>> => {
    const data = await request<TData>(
      `/${resource}/${encodeURIComponent(String(id))}`,
      { method: "DELETE" },
    );

    return { data };
  },

  getApiUrl,
};
