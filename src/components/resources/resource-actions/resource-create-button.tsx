import Link from "next/link";
import type { ResourceConfig } from "@/types/resource";
import { buttonVariants } from "@/components/ui/button";
import { Plus } from "lucide-react";

type Props = {
  resource: ResourceConfig;
  href?: string;
};

export const ResourceCreateButton = ({ resource, href }: Props) => {
  return (
    <Link
      href={href ?? `/${resource.name}/create`}
      className={buttonVariants()}
    >
      <Plus className="me-2 size-4" />
      Create {resource.label}
    </Link>
  );
};
