"use client";

import Link from "next/link";
import type { ResourceIconName } from "@/config/resources";
import { cn } from "@/lib/utils";
import { ResourceIcon } from "./resource-icon";

type SidebarNavItemProps = {
  href: string;
  label: string;
  icon?: ResourceIconName;
  isActive: boolean;
  onNavigate?: () => void;
};

export const SidebarNavItem = ({
  href,
  label,
  icon,
  isActive,
  onNavigate,
}: SidebarNavItemProps) => {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
        isActive
          ? "bg-primary text-primary-foreground font-medium shadow-xs"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <ResourceIcon name={icon} className="size-4 shrink-0" />
      <span className="truncate">{label}</span>
    </Link>
  );
};
