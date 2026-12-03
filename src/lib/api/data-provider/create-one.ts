import { request } from "../http-client";
import type { BaseRecord, CreateParams, CreateResponse } from "@refinedev/core";

export const create = async <
  TData extends BaseRecord = BaseRecord,
  TVariables = {},
>({
  resource,
  variables,
}: CreateParams<TVariables>): Promise<CreateResponse<TData>> => {
  const data = await request<TData>(`/${resource}`, {
    method: "POST",
    body: JSON.stringify(variables),
  });

  return { data };
};
