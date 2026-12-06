"use client";

import { cn } from "@/lib/utils";

type ResourceShowSkeletonProps = {
  fieldsCount?: number;
  columns?: 1 | 2;
  className?: string;
};

export const ResourceShowSkeleton = ({
  fieldsCount = 6,
  columns = 2,
  className,
}: ResourceShowSkeletonProps) => {
  const count = Math.max(1, fieldsCount);

  return (
    <div
      role="status"
      aria-label="Loading details"
      className={cn("rounded-lg border bg-card p-6", className)}
    >
      <div
        className={cn(
          "grid gap-6",
          columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
        )}
      >
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-3.5 w-24 animate-pulse rounded bg-muted" />
            <div className="h-5 w-40 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
};
