import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { ResourceIcon } from "@/components/layout/resource-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { NavigationResourceItem } from "@/config/resources";

type ResourceDirectoryCardProps = {
  item: NavigationResourceItem;
};

export const ResourceDirectoryCard = ({ item }: ResourceDirectoryCardProps) => {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary/40">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ResourceIcon name={item.icon} className="size-4" />
          </div>
          <div className="min-w-0 space-y-1">
            <h3 className="truncate text-sm font-semibold">{item.label}</h3>
            <p className="truncate font-mono text-xs text-muted-foreground">
              /{item.name}
            </p>
          </div>
        </div>

        <Badge variant="secondary">{item.fieldsCount} fields</Badge>
      </div>

      <div className="flex items-center justify-between gap-2 border-t pt-3">
        <Button
          variant="ghost"
          size="sm"
          render={<Link href={item.href} />}
        >
          <span>View List</span>
          <ArrowRight className="size-3.5 rtl:rotate-180" />
        </Button>

        <Button
          variant="outline"
          size="sm"
          render={<Link href={item.createHref} />}
        >
          <Plus className="size-3.5" />
          <span>Create</span>
        </Button>
      </div>
    </div>
  );
};
