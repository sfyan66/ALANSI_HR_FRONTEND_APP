"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AppSidebarContent } from "./app-sidebar-content";

export const MobileNavDrawer = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Open navigation menu"
            className="lg:hidden"
          />
        }
      >
        <Menu className="size-5" />
      </DialogTrigger>

      <DialogContent
        showCloseButton={true}
        className="top-0 start-0 h-full max-w-72 translate-x-0 translate-y-0 rounded-none border-e p-0 sm:max-w-72"
      >
        <DialogTitle className="sr-only">Navigation Menu</DialogTitle>
        <AppSidebarContent onNavigate={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};
