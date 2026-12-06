"use client";

import {
  type BaseKey,
  type BaseRecord,
  type HttpError,
  useDelete,
  useNotification,
} from "@refinedev/core";
import { useCallback } from "react";
import { extractFormSubmissionError } from "@/lib/form/map-api-errors-to-form";
import type { ResourceConfig } from "@/types/resource";

type UseResourceDeleteOptions<T extends BaseRecord = BaseRecord> = {
  resource?: ResourceConfig<T>;
  onSuccess?: (id: BaseKey) => void | Promise<void>;
  onError?: (error: unknown, id: BaseKey) => void;
};

export const useResourceDelete = <T extends BaseRecord = BaseRecord>({
  resource,
  onSuccess,
  onError,
}: UseResourceDeleteOptions<T>) => {
  const { mutateAsync, mutation } = useDelete<T, HttpError>();
  const { open } = useNotification();

  const deleteRecord = useCallback(
    async (id: BaseKey) => {
      if (!resource) {
        throw new Error("Resource configuration is not available");
      }

      try {
        await mutateAsync({
          resource: resource.name,
          id,
          invalidates: ["list", "many"],
          successNotification: false,
          errorNotification: false,
        });

        open?.({
          type: "success",
          message: `${resource.label} deleted successfully`,
        });

        await onSuccess?.(id);
      } catch (error) {
        const message =
          extractFormSubmissionError(error) ?? "Failed to delete record";

        open?.({
          type: "error",
          message: `Failed to delete ${resource.label}`,
          description: message,
        });

        onError?.(error, id);
        throw error;
      }
    },
    [resource, mutateAsync, open, onSuccess, onError],
  );

  return {
    deleteRecord,
    isDeleting: mutation.isPending,
  };
};
