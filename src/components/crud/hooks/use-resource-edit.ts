"use client";

import {
  type BaseKey,
  type BaseRecord,
  type HttpError,
  useGo,
  useNotification,
  useOne,
  useUpdate,
} from "@refinedev/core";
import { useCallback } from "react";
import { extractFormSubmissionError } from "@/lib/form/map-api-errors-to-form";
import type { ResourceConfig } from "@/types/resource";
import { resolveResourceRoute } from "../helpers/resolve-resource-route";
import type { CrudRedirectTarget } from "../types/crud.types";

type UseResourceEditOptions<T extends BaseRecord = BaseRecord> = {
  resource?: ResourceConfig<T>;
  id: BaseKey;
  basePath?: string;
  redirectTo?: Exclude<CrudRedirectTarget, "edit">;
  onSuccess?: (record: T) => void;
  onError?: (error: unknown) => void;
};

export const useResourceEdit = <T extends BaseRecord = BaseRecord>({
  resource,
  id,
  basePath = "",
  redirectTo = "list",
  onSuccess,
  onError,
}: UseResourceEditOptions<T>) => {
  const { result, query } = useOne<T, HttpError>({
    resource: resource?.name,
    id,
    errorNotification: false,
    queryOptions: {
      enabled: Boolean(resource) && id !== undefined && id !== "",
    },
  });

  const { mutateAsync, mutation } = useUpdate<T, HttpError, T>();
  const { open } = useNotification();
  const go = useGo();

  const updateRecord = useCallback(
    async (values: T) => {
      if (!resource) {
        throw new Error("Resource configuration is not available");
      }

      try {
        const response = await mutateAsync({
          resource: resource.name,
          id,
          values,
          invalidates: ["list", "many", "detail"],
          successNotification: false,
          errorNotification: false,
        });

        open?.({
          type: "success",
          message: `${resource.label} updated successfully`,
        });

        onSuccess?.(response.data);

        if (redirectTo !== false) {
          const targetRoute =
            redirectTo === "show"
              ? resolveResourceRoute(resource.name, "show", id, basePath)
              : resolveResourceRoute(resource.name, "list", undefined, basePath);

          go({ to: targetRoute });
        }
      } catch (error) {
        const message =
          extractFormSubmissionError(error) ?? "Failed to update record";

        open?.({
          type: "error",
          message: `Failed to update ${resource.label}`,
          description: message,
        });

        onError?.(error);
        throw error;
      }
    },
    [
      resource,
      mutateAsync,
      id,
      open,
      onSuccess,
      redirectTo,
      basePath,
      go,
      onError,
    ],
  );

  return {
    record: result,
    isLoading: query.isLoading,
    isError: query.isError,
    loadError: query.error,
    refetch: query.refetch,
    updateRecord,
    isUpdating: mutation.isPending,
    updateError: mutation.error,
  };
};
