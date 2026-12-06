import { ResourceCreate, ResourceEdit, ResourceList, ResourceShow } from "@/components/crud";
import { InvalidRecordIdState } from "@/components/crud/components/invalid-record-id-state";
import { assertValidResource } from "@/lib/routing/assert-valid-resource";
import { validateRecordId } from "@/lib/routing/validate-record-id";

type ResourceRouteParams = {
  resource: string;
  id?: string;
};

type ResourceIdRouteBoundaryProps = {
  mode: "edit" | "show" | "list" | "create";
  params: Promise<ResourceRouteParams>;
};

export const ResourceIdRouteBoundary = async ({
  mode,
  params,
}: ResourceIdRouteBoundaryProps) => {
  const { resource: resourceParam, id: rawId } = await params;
  const config = assertValidResource(resourceParam);

  if (mode === "list") {
    return <ResourceList resourceName={config.name} />;
  }

  if (mode === "create") {
    return <ResourceCreate resourceName={config.name} />;
  }

  const validation = validateRecordId(rawId ?? "", config);

  if (!validation.valid) {
    return (
      <InvalidRecordIdState
        resource={config}
        id={rawId ?? ""}
        reason={validation.reason}
      />
    );
  }

  if (mode === "edit") {
    return <ResourceEdit resourceName={config.name} id={validation.id} />;
  }

  return <ResourceShow resourceName={config.name} id={validation.id} />;
};
