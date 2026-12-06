import type { BaseKey } from "@refinedev/core";
import type { ResourceRouteAction } from "../types/crud.types";

/**
 * Builds a route path for a resource CRUD action while honoring an optional basePath.
 */
export const resolveResourceRoute = (
  resourceName: string,
  action: ResourceRouteAction,
  id?: BaseKey,
  basePath = "",
): string => {
  const normalizedBase = basePath.replace(/\/+$/, "");
  const resourceRoot = `${normalizedBase}/${resourceName}`;

  if (action === "list") {
    return resourceRoot;
  }

  if (action === "create") {
    return `${resourceRoot}/create`;
  }

  const encodedId = id !== undefined ? encodeURIComponent(String(id)) : "";
  return `${resourceRoot}/${action}/${encodedId}`;
};
