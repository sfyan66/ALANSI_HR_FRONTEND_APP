import { request } from "../http-client";
import { BaseRecord, UpdateParams, UpdateResponse } from "@refinedev/core";

export const update = async <
  TData extends BaseRecord = BaseRecord,
  TVariables = {},
>({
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
};
