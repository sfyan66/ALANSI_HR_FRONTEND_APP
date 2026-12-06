import { Suspense } from "react";
import { ResourceIdRouteBoundary } from "@/components/routing/resource-id-route-boundary";

export default function ResourceListPage({
  params,
}: PageProps<"/[resource]">) {
  return (
    <Suspense
      fallback={
        <div className="h-64 animate-pulse rounded-lg border bg-card" />
      }
    >
      <ResourceIdRouteBoundary mode="list" params={params} />
    </Suspense>
  );
}
