import type { ResourceProps } from "@refinedev/core";
import { registrySortResources } from "./registry-sort";
import { resourceNavMeta } from "./resource-nav-meta";

/**
 * Maps all registered ResourceConfig entries into Refine ResourceProps routes
 * with navigation and CRUD metadata.
 */
export const getRefineResources = (): ResourceProps[] => {
  return registrySortResources().map((resource) => {
    const navMeta = resourceNavMeta[resource.name];
    const group = resource.group ?? navMeta?.group ?? "Resources";
    const order = resource.navOrder ?? navMeta?.order ?? 999;

    return {
      name: resource.name,
      list: `/${resource.name}`,
      create: `/${resource.name}/create`,
      edit: `/${resource.name}/edit/:id`,
      show: `/${resource.name}/show/:id`,
      meta: {
        label: resource.label,
        group,
        order,
        hide: Boolean(resource.hideInNav),
        canDelete: true,
        primaryKey: resource.primaryKey,
        iconName: navMeta?.icon ?? "folder",
      },
    };
  });
};
