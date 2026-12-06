"use client";

import type { NotificationProvider } from "@refinedev/core";
import { toast } from "sonner";

export const notificationProvider: NotificationProvider = {
  open: ({ key, message, description, type, cancelMutation }) => {
    if (type === "success") {
      toast.success(message, {
        id: key,
        description,
      });
      return;
    }

    if (type === "error") {
      toast.error(message, {
        id: key,
        description,
      });
      return;
    }

    toast.loading(message, {
      id: key,
      description,
      action: cancelMutation
        ? {
            label: "Undo",
            onClick: () => cancelMutation(),
          }
        : undefined,
    });
  },

  close: (key) => {
    toast.dismiss(key);
  },
};
