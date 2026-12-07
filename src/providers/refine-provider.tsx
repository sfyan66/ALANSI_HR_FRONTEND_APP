"use client";

import { Refine } from "@refinedev/core";
import routerProvider from "@refinedev/nextjs-router";
import { Suspense, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { getRefineResources } from "@/config/resources";
import { dataProvider } from "@/lib/api/data-provider";
import { notificationProvider } from "./notification-provider";
import { getRefineAccessControlProvider } from "./refine-access-control-provider";

type RefineProviderProps = {
  children: ReactNode;
};

export const RefineProvider = ({ children }: RefineProviderProps) => {
  return (
    <Suspense fallback={null}>
      <Refine
        dataProvider={dataProvider}
        notificationProvider={notificationProvider}
        routerProvider={routerProvider}
        resources={getRefineResources()}
        accessControlProvider={getRefineAccessControlProvider()}
        options={{
          syncWithLocation: false,
          disableTelemetry: true,
        }}
      >
        {children}
        <Toaster />
      </Refine>
    </Suspense>
  );
};
