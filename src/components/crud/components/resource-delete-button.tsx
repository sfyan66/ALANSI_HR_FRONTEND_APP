"use client";

import type { BaseKey, BaseRecord } from "@refinedev/core";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { DeleteConfirmationDialog } from "@/components/tables/components/delete-confirmation-dialog";
import type { PendingConfirmAction } from "@/components/tables/types/table.types";
import { Button } from "@/components/ui/button";
import type { ResourceConfig } from "@/types/resource";
import { useResourceDelete } from "../hooks/use-resource-delete";

type ResourceDeleteButtonProps<T extends BaseRecord = BaseRecord> = {
  resource: ResourceConfig<T>;
  id: BaseKey;
  label?: string;
  confirmTitle?: string;
  confirmDescription?: string;
  onSuccess?: (id: BaseKey) => void | Promise<void>;
  onError?: (error: unknown, id: BaseKey) => void;
  disabled?: boolean;
  className?: string;
};

export const ResourceDeleteButton = <T extends BaseRecord = BaseRecord>({
  resource,
  id,
  label = "Delete",
  confirmTitle = "Delete Record",
  confirmDescription = "Are you sure you want to delete this record? This action cannot be undone.",
  onSuccess,
  onError,
  disabled = false,
  className,
}: ResourceDeleteButtonProps<T>) => {
  const [pendingAction, setPendingAction] =
    useState<PendingConfirmAction | null>(null);

  const { deleteRecord, isDeleting } = useResourceDelete({
    resource,
    onSuccess,
    onError,
  });

  const handleOpenConfirm = () => {
    setPendingAction({
      title: confirmTitle,
      description: confirmDescription,
      confirmLabel: "Delete",
      cancelLabel: "Cancel",
      variant: "destructive",
      onConfirm: () => deleteRecord(id),
    });
  };

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        size="sm"
        disabled={disabled || isDeleting}
        onClick={handleOpenConfirm}
        className={className}
      >
        <Trash2 className="size-4" />
        <span>{label}</span>
      </Button>

      <DeleteConfirmationDialog
        pendingAction={pendingAction}
        onClose={() => setPendingAction(null)}
      />
    </>
  );
};
