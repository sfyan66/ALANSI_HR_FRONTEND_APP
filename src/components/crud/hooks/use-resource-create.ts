"use client";

import {
  type BaseRecord,
  type HttpError,
  useCreate,
  useGo,
  useNotification,
} from "@refinedev/core";
import { useCallback } from "react";
import { extractFormSubmissionError } from "@/lib/form/map-api-errors-to-form";
import type { ResourceConfig } from "@/types/resource";
import { resolveRecordId } from "../helpers/resolve-record-id";
import { resolveResourceRoute } from "../helpers/resolve-resource-route";
import type { CrudRedirectTarget } from "../types/crud.types";

type UseResourceCreateOptions<T extends BaseRecord = BaseRecord> = {
  resource?: ResourceConfig<T>;
  basePath?: string;
  redirectTo?: CrudRedirectTarget;
  onSuccess?: (record: T) => void;
  onError?: (error: unknown) => void;
};

export const useResourceCreate = <T extends BaseRecord = BaseRecord>({
  resource,
  basePath = "",
  redirectTo = "list",
  onSuccess,
  onError,
}: UseResourceCreateOptions<T>) => {
  const { mutateAsync, mutation } = useCreate<T, HttpError, T>();
  const { open } = useNotification();
  const go = useGo();

  const createRecord = useCallback(
    async (values: T) => {
      if (!resource) {
        throw new Error("Resource configuration is not available");
      }

      try {
        const response = await mutateAsync({
          resource: resource.name,
          values,
          invalidates: ["list", "many"],
          successNotification: false,
          errorNotification: false,
        });

        open?.({
          type: "success",
          message: `${resource.label} created successfully`,
        });

        onSuccess?.(response.data);

        if (redirectTo !== false) {
          const createdId = resolveRecordId(response.data, resource.primaryKey);
          const targetRoute =
            redirectTo === "list" || createdId === undefined
              ? resolveResourceRoute(resource.name, "list", undefined, basePath)
              : resolveResourceRoute(
                  resource.name,
                  redirectTo,
                  createdId,
                  basePath,
                );

          go({ to: targetRoute });
        }
      } catch (error) {
        const message =
          extractFormSubmissionError(error) ?? "Failed to create record";

        open?.({
          type: "error",
          message: `Failed to create ${resource.label}`,
          description: message,
        });

        onError?.(error);
        throw error;
      }
    },
    [resource, mutateAsync, open, onSuccess, redirectTo, basePath, go, onError],
  );

  return {
    createRecord,
    isCreating: mutation.isPending,
    error: mutation.error,
  };
};
