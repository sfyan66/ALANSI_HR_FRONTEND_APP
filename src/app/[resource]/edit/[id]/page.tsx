import { Suspense } from "react";
import { FormSkeleton } from "@/components/forms";
import { ResourceIdRouteBoundary } from "@/components/routing/resource-id-route-boundary";

export default function ResourceEditPage({
  params,
}: PageProps<"/[resource]/edit/[id]">) {
  return (
    <Suspense
      fallback={
        <div className="rounded-lg border bg-card p-6">
          <FormSkeleton fieldsCount={5} />
        </div>
      }
    >
      <ResourceIdRouteBoundary mode="edit" params={params} />
    </Suspense>
  );
}
