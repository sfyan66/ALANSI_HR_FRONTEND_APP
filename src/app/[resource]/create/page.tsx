import { Suspense } from "react";
import { FormSkeleton } from "@/components/forms";
import { ResourceIdRouteBoundary } from "@/components/routing/resource-id-route-boundary";

export default function ResourceCreatePage({
  params,
}: PageProps<"/[resource]/create">) {
  return (
    <Suspense
      fallback={
        <div className="rounded-lg border bg-card p-6">
          <FormSkeleton fieldsCount={5} />
        </div>
      }
    >
      <ResourceIdRouteBoundary mode="create" params={params} />
    </Suspense>
  );
}
