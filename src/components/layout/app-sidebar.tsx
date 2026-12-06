"use client";

import { AppSidebarContent } from "./app-sidebar-content";

export const AppSidebar = () => {
  return (
    <aside className="hidden border-e bg-card lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
      <AppSidebarContent />
    </aside>
  );
};
