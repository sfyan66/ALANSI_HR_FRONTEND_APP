import type { BaseRecord } from "@refinedev/core";
import { getResourceConfig } from "@/config/resources";
import type { ResourceConfig } from "@/types/resource";

/**
 * Resolves a ResourceConfig either from a direct config object or by looking up
 * `resourceName` in the central resource registry.
 */
export const resolveResourceConfig = <T extends BaseRecord = BaseRecord>(
  resource?: ResourceConfig<T>,
  resourceName?: string,
): ResourceConfig<T> | undefined => {
  if (resource) {
    return resource;
  }

  if (!resourceName) {
    return undefined;
  }

  return getResourceConfig(resourceName) as ResourceConfig<T> | undefined;
};
