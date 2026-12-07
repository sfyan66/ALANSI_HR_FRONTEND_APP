import { resourceRegistry } from "./registry";

export const getResourceCapabilities = (name?: string) => {
  const resource = resourceRegistry.find(
    (r) => name !== undefined && r.name === name,
  );

  if (!resource) {
    return undefined;
  }

  const defaultResourceCapabilities = {
    create: true,
    update: true,
    delete: true,
    show: true,
    list: true,
  } as const;

  return {
    ...defaultResourceCapabilities,
    ...resource.capabilities,
  };
};
