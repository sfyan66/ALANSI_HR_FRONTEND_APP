import { notFound } from "next/navigation";
import { getResourceConfig } from "@/config/resources";
import type { ResourceConfig } from "@/types/resource";

/**
 * Resolves a ResourceConfig from a dynamic `[resource]` route param or triggers
 * Next.js `notFound()` when the resource is not registered.
 */
export const assertValidResource = (resourceParam: string): ResourceConfig => {
  let decodedName = resourceParam;

  try {
    decodedName = decodeURIComponent(resourceParam);
  } catch {
    notFound();
  }

  const config = getResourceConfig(decodedName);
  if (!config) {
    notFound();
  }

  return config;
};
