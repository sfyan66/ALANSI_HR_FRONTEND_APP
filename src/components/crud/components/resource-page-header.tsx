"use client";

import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ResourcePageHeaderProps = {
  title: string;
  description?: string;
  onBack?: () => void;
  backLabel?: string;
  actions?: ReactNode;
  className?: string;
};

export const ResourcePageHeader = ({
  title,
  description,
  onBack,
  backLabel = "Back",
  actions,
  className,
}: ResourcePageHeaderProps) => {
  return (
    <div
      className={cn(
        "flex flex-wrap items-start justify-between gap-4",
        className,
      )}
    >
      <div className="space-y-1">
        {onBack && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="-ms-2 mb-1 text-muted-foreground"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" />
            <span>{backLabel}</span>
          </Button>
        )}

        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>

        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
};
