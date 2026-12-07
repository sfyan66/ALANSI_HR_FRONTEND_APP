import { getResourceCapabilities } from "@/config/resources";
import type { AccessControlProvider } from "@refinedev/core";

export const getRefineAccessControlProvider = (): AccessControlProvider => {
  const capabilityMap = {
    list: "list",
    show: "show",
    create: "create",
    edit: "update",
    delete: "delete",
  } as const;

  return {
    can: async ({ resource, action }) => {
      const capabilities = getResourceCapabilities(resource);

      if (!capabilities) {
        return { can: false };
      }

      const capability = capabilityMap[action as keyof typeof capabilityMap];

      if (!capability) {
        return { can: false };
      }

      return {
        can: capabilities[capability],
      };
    },
  };
};
