import type { ResourceConfig } from "@/types/resource";
import { resourceRegistry } from "./registry";

/**
 * Looks up a registered resource configuration by its unique `name`.
 */
export const getResourceConfig = (
  name: string,
): ResourceConfig | undefined => {
  return resourceRegistry.find((resource) => resource.name === name);
};
