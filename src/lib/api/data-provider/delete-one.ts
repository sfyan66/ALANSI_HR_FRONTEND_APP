import { request } from "../http-client";
import type {
  BaseRecord,
  DeleteOneParams,
  DeleteOneResponse,
} from "@refinedev/core";

export const deleteOne = async <
  TData extends BaseRecord = BaseRecord,
  TVariables = {},
>({
  resource,
  id,
}: DeleteOneParams<TVariables>): Promise<DeleteOneResponse<TData>> => {
  const data = await request<TData>(
    `/${resource}/${encodeURIComponent(String(id))}`,
    { method: "DELETE" },
  );

  return { data };
};
