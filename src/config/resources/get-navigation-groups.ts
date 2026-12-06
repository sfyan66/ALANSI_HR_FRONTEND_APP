import type { ResourceConfig } from "@/types/resource";
import { registrySortResources } from "./registry-sort";
import { type ResourceIconName, resourceNavMeta } from "./resource-nav-meta";

export type NavigationResourceItem = {
  name: string;
  label: string;
  href: string;
  createHref: string;
  icon: ResourceIconName;
  fieldsCount: number;
  resource: ResourceConfig;
};

export type NavigationGroup = {
  id: string;
  label: string;
  items: NavigationResourceItem[];
};

const GROUP_ORDER = ["Employee Management", "Attendance & Shifts", "Resources"];

/**
 * Builds ordered navigation groups from the resource registry for sidebar
 * and resource directory rendering.
 */
export const getNavigationGroups = (): NavigationGroup[] => {
  const groupsMap = new Map<string, NavigationResourceItem[]>();

  for (const resource of registrySortResources()) {
    if (resource.hideInNav) continue;

    const navMeta = resourceNavMeta[resource.name];
    const groupLabel = resource.group ?? navMeta?.group ?? "Resources";
    const items = groupsMap.get(groupLabel) ?? [];

    items.push({
      name: resource.name,
      label: resource.label,
      href: `/${resource.name}`,
      createHref: `/${resource.name}/create`,
      icon: navMeta?.icon ?? "folder",
      fieldsCount: resource.fields.length,
      resource,
    });

    groupsMap.set(groupLabel, items);
  }

  return Array.from(groupsMap.entries())
    .sort(([a], [b]) => {
      const aIndex = GROUP_ORDER.indexOf(a);
      const bIndex = GROUP_ORDER.indexOf(b);
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return a.localeCompare(b);
    })
    .map(([label, items]) => ({
      id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      label,
      items,
    }));
};
