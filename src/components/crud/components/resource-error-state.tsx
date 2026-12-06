"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ResourceErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  onBack?: () => void;
  backLabel?: string;
  className?: string;
};

export const ResourceErrorState = ({
  title = "Unable to load resource",
  message,
  onRetry,
  onBack,
  backLabel = "Back to list",
  className,
}: ResourceErrorStateProps) => {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-4 rounded-lg border border-destructive/40 bg-destructive/5 p-6",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-destructive">{title}</h2>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
      </div>

      {(onRetry || onBack) && (
        <div className="flex flex-wrap items-center gap-2">
          {onRetry && (
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              <RefreshCw className="size-3.5" />
              <span>Retry</span>
            </Button>
          )}
          {onBack && (
            <Button type="button" variant="ghost" size="sm" onClick={onBack}>
              <span>{backLabel}</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
