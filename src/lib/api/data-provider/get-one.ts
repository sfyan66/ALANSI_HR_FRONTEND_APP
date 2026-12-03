import { request } from "../http-client";
import type { BaseRecord, GetOneParams, GetOneResponse } from "@refinedev/core";

export const getOne = async <TData extends BaseRecord = BaseRecord>({
  resource,
  id,
}: GetOneParams): Promise<GetOneResponse<TData>> => {
  const data = await request<TData>(
    `/${resource}/${encodeURIComponent(String(id))}`,
  );

  return { data };
};
