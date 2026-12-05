"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PendingConfirmAction } from "../types/table.types";

type DeleteConfirmationDialogProps = {
  pendingAction: PendingConfirmAction | null;
  onClose: () => void;
};

export const DeleteConfirmationDialog = ({
  pendingAction,
  onClose,
}: DeleteConfirmationDialogProps) => {
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleOpenChange = (open: boolean) => {
    if (!open && !isPending) {
      setErrorMessage(null);
      onClose();
    }
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;

    setIsPending(true);
    setErrorMessage(null);

    try {
      await pendingAction.onConfirm();
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Action failed. Please try again.",
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog open={pendingAction !== null} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={!isPending}>
        <DialogHeader>
          <DialogTitle>{pendingAction?.title ?? "Confirm Action"}</DialogTitle>
          <DialogDescription>
            {pendingAction?.description ??
              "Are you sure you want to continue? This action cannot be undone."}
          </DialogDescription>
        </DialogHeader>

        {errorMessage && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isPending}
          >
            {pendingAction?.cancelLabel ?? "Cancel"}
          </Button>

          <Button
            type="button"
            variant={
              pendingAction?.variant === "destructive"
                ? "destructive"
                : "default"
            }
            onClick={handleConfirm}
            disabled={isPending}
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {pendingAction?.confirmLabel ?? "Confirm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
