import type { ResourceProps } from "@refinedev/core";
import { resourceRegistry } from "./registry";

/**
 * Maps all registered ResourceConfig entries into Refine ResourceProps routes.
 */
export const getRefineResources = (): ResourceProps[] => {
  return resourceRegistry.map((resource) => ({
    name: resource.name,
    list: `/${resource.name}`,
    create: `/${resource.name}/create`,
    edit: `/${resource.name}/edit/:id`,
    show: `/${resource.name}/show/:id`,
    meta: {
      label: resource.label,
    },
  }));
};
