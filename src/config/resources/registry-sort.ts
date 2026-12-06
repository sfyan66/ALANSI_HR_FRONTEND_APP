import { resourceRegistry } from "./registry";
import { resourceNavMeta } from "./resource-nav-meta";

/**
 * Returns a copy of resourceRegistry sorted by navigation order and label.
 */
export const registrySortResources = () => {
  return [...resourceRegistry].sort((a, b) => {
    const aOrder = a.navOrder ?? resourceNavMeta[a.name]?.order ?? 999;
    const bOrder = b.navOrder ?? resourceNavMeta[b.name]?.order ?? 999;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return a.label.localeCompare(b.label);
  });
};
