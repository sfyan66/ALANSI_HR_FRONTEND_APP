"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ResourceIconName } from "@/config/resources";
import { cn } from "@/lib/utils";
import { SidebarNavItem } from "./sidebar-nav-item";

export type SidebarNavGroupItem = {
  key: string;
  name: string;
  label: string;
  href: string;
  icon: ResourceIconName;
};

type SidebarNavGroupProps = {
  label: string;
  items: SidebarNavGroupItem[];
  activeKey?: string;
  pathname: string;
  onNavigate?: () => void;
};

export const SidebarNavGroup = ({
  label,
  items,
  activeKey,
  pathname,
  onNavigate,
}: SidebarNavGroupProps) => {
  const [collapsed, setCollapsed] = useState(false);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        aria-expanded={!collapsed}
        className="flex w-full items-center justify-between px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
      >
        <span className="truncate">{label}</span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 transition-transform",
            collapsed && "-rotate-90 rtl:rotate-90",
          )}
        />
      </button>

      {!collapsed && (
        <nav aria-label={label} className="space-y-0.5">
          {items.map((item) => {
            const isActive =
              activeKey === item.key ||
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <SidebarNavItem
                key={item.key}
                href={item.href}
                label={item.label}
                icon={item.icon}
                isActive={isActive}
                onNavigate={onNavigate}
              />
            );
          })}
        </nav>
      )}
    </div>
  );
};
