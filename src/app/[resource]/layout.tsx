import type { ReactNode } from "react";
import { assertValidResource } from "@/lib/routing/assert-valid-resource";
import { getResourceStaticParams } from "@/lib/routing/get-resource-static-params";

export const instant = false;

export function generateStaticParams() {
  return getResourceStaticParams();
}

export default async function ResourceLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  assertValidResource(resource);

  return <>{children}</>;
}
