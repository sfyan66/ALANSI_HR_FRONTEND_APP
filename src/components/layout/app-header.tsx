"use client";

import { useResourceParams } from "@refinedev/core";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getResourceConfig } from "@/config/resources";
import { MobileNavDrawer } from "./mobile-nav-drawer";

const ACTION_LABELS: Record<string, string> = {
  create: "Create",
  edit: "Edit",
  show: "Details",
};

export const AppHeader = () => {
  const pathname = usePathname() ?? "/";
  const { resource, action } = useResourceParams();

  const segments = pathname.split("/").filter(Boolean);
  const resourceSlug = resource?.name ?? segments[0];
  const resolvedConfig = resourceSlug
    ? getResourceConfig(resourceSlug)
    : undefined;

  const resourceLabel =
    typeof resource?.meta?.label === "string"
      ? resource.meta.label
      : resolvedConfig?.label;

  const currentAction =
    action && action !== "list"
      ? action
      : segments[1] && ACTION_LABELS[segments[1]]
        ? segments[1]
        : undefined;

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur-xs sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <MobileNavDrawer />

        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-1.5 text-sm"
        >
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Resources
          </Link>

          {resourceLabel && resourceSlug && (
            <>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground rtl:rotate-180" />
              <Link
                href={`/${resourceSlug}`}
                className={
                  currentAction
                    ? "truncate text-muted-foreground transition-colors hover:text-foreground"
                    : "truncate font-medium text-foreground"
                }
              >
                {resourceLabel}
              </Link>
            </>
          )}

          {currentAction && ACTION_LABELS[currentAction] && (
            <>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground rtl:rotate-180" />
              <span className="truncate font-medium text-foreground">
                {ACTION_LABELS[currentAction]}
              </span>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
