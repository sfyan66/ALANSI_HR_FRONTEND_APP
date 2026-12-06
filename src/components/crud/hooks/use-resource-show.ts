"use client";

import {
  type BaseKey,
  type BaseRecord,
  type HttpError,
  useOne,
} from "@refinedev/core";
import type { ResourceConfig } from "@/types/resource";

type UseResourceShowOptions<T extends BaseRecord = BaseRecord> = {
  resource?: ResourceConfig<T>;
  id: BaseKey;
};

export const useResourceShow = <T extends BaseRecord = BaseRecord>({
  resource,
  id,
}: UseResourceShowOptions<T>) => {
  const { result, query } = useOne<T, HttpError>({
    resource: resource?.name,
    id,
    errorNotification: false,
    queryOptions: {
      enabled: Boolean(resource) && id !== undefined && id !== "",
    },
  });

  return {
    record: result,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
};
