import { Suspense } from "react";
import { ResourceShowSkeleton } from "@/components/crud";
import { ResourceIdRouteBoundary } from "@/components/routing/resource-id-route-boundary";

export default function ResourceShowPage({
  params,
}: PageProps<"/[resource]/show/[id]">) {
  return (
    <Suspense fallback={<ResourceShowSkeleton fieldsCount={6} columns={2} />}>
      <ResourceIdRouteBoundary mode="show" params={params} />
    </Suspense>
  );
}
