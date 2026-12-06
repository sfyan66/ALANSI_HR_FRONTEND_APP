"use client";

import { AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ResourceConfig } from "@/types/resource";

type InvalidRecordIdStateProps = {
  resource: ResourceConfig;
  id: string;
  reason: string;
  className?: string;
};

export const InvalidRecordIdState = ({
  resource,
  id,
  reason,
  className,
}: InvalidRecordIdStateProps) => {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-4 rounded-lg border border-destructive/40 bg-destructive/5 p-6",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
        <div className="space-y-1">
          <h1 className="text-lg font-semibold text-destructive">
            Invalid Record ID
          </h1>
          <p className="text-sm text-muted-foreground">
            {reason}{" "}
            <span className="font-mono text-foreground">
              ({String(id)})
            </span>
          </p>
        </div>
      </div>

      <Button
        variant="outline"
        size="sm"
        render={<Link href={`/${resource.name}`} />}
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        <span>Back to {resource.label}</span>
      </Button>
    </div>
  );
};
