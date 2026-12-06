import { resourceRegistry } from "@/config/resources";

/**
 * Generates static `[resource]` segment parameters from all registered resources.
 */
export const getResourceStaticParams = (): Array<{ resource: string }> => {
  return resourceRegistry.map((resource) => ({
    resource: resource.name,
  }));
};
