"use client";

import { useMenu } from "@refinedev/core";
import { LayoutGrid, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getNavigationGroups,
  type ResourceIconName,
} from "@/config/resources";
import { cn } from "@/lib/utils";
import {
  SidebarNavGroup,
  type SidebarNavGroupItem,
} from "./sidebar-nav-group";

type AppSidebarContentProps = {
  onNavigate?: () => void;
};

const GROUP_ORDER = ["Employee Management", "Attendance & Shifts", "Resources"];

export const AppSidebarContent = ({ onNavigate }: AppSidebarContentProps) => {
  const pathname = usePathname() ?? "/";
  const { menuItems, selectedKey } = useMenu();
  const [searchQuery, setSearchQuery] = useState("");

  const groupedSections = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (menuItems.length > 0) {
      const groupsMap = new Map<string, SidebarNavGroupItem[]>();

      for (const item of menuItems) {
        const label = item.label ?? item.name;
        if (
          normalizedQuery &&
          !label.toLowerCase().includes(normalizedQuery) &&
          !item.name.toLowerCase().includes(normalizedQuery)
        ) {
          continue;
        }

        const groupLabel =
          typeof item.meta?.group === "string" ? item.meta.group : "Resources";
        const iconName =
          typeof item.meta?.iconName === "string"
            ? (item.meta.iconName as ResourceIconName)
            : "folder";

        const groupItems = groupsMap.get(groupLabel) ?? [];
        groupItems.push({
          key: item.key,
          name: item.name,
          label,
          href: item.route ?? `/${item.name}`,
          icon: iconName,
        });
        groupsMap.set(groupLabel, groupItems);
      }

      return Array.from(groupsMap.entries())
        .sort(([a], [b]) => {
          const aIndex = GROUP_ORDER.indexOf(a);
          const bIndex = GROUP_ORDER.indexOf(b);
          if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
          if (aIndex !== -1) return -1;
          if (bIndex !== -1) return 1;
          return a.localeCompare(b);
        })
        .map(([label, items]) => ({ label, items }));
    }

    return getNavigationGroups()
      .map((group) => ({
        label: group.label,
        items: group.items
          .filter(
            (item) =>
              !normalizedQuery ||
              item.label.toLowerCase().includes(normalizedQuery) ||
              item.name.toLowerCase().includes(normalizedQuery),
          )
          .map((item) => ({
            key: `/${item.name}`,
            name: item.name,
            label: item.label,
            href: item.href,
            icon: item.icon,
          })),
      }))
      .filter((group) => group.items.length > 0);
  }, [menuItems, searchQuery]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b px-4 py-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LayoutGrid className="size-4" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">Attendance</div>
            <div className="truncate text-xs font-normal text-muted-foreground">
              Resource Management
            </div>
          </div>
        </Link>
      </div>

      <div className="border-b p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 start-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter resources..."
            aria-label="Filter resources"
            className="h-8 ps-8 pe-8 text-xs"
          />
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setSearchQuery("")}
              aria-label="Clear filter"
              className="absolute top-1/2 end-1 -translate-y-1/2 text-muted-foreground"
            >
              <X className="size-3" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-3">
        <Link
          href="/"
          onClick={onNavigate}
          aria-current={pathname === "/" ? "page" : undefined}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
            pathname === "/"
              ? "bg-primary text-primary-foreground font-medium shadow-xs"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <LayoutGrid className="size-4 shrink-0" />
          <span>Overview</span>
        </Link>

        {groupedSections.length === 0 ? (
          <p className="px-3 py-4 text-center text-xs text-muted-foreground">
            No matching resources
          </p>
        ) : (
          groupedSections.map((group) => (
            <SidebarNavGroup
              key={group.label}
              label={group.label}
              items={group.items}
              activeKey={selectedKey}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          ))
        )}
      </div>
    </div>
  );
};
