"use client";

import { cn } from "@/lib/utils";

type FormSkeletonProps = {
  fieldsCount?: number;
  columns?: 1 | 2;
  className?: string;
};

export const FormSkeleton = ({
  fieldsCount = 4,
  columns = 1,
  className,
}: FormSkeletonProps) => {
  const count = Math.max(1, fieldsCount);

  return (
    <div
      role="status"
      aria-label="Loading form"
      className={cn("space-y-6", className)}
    >
      <div
        className={cn(
          "grid gap-4",
          columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
        )}
      >
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            <div className="h-9 w-full animate-pulse rounded-md bg-muted" />
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-2">
        <div className="h-8 w-24 animate-pulse rounded-lg bg-muted" />
      </div>
    </div>
  );
};
