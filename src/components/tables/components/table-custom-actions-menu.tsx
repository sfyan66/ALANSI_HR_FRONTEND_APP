"use client";

import type { BaseRecord } from "@refinedev/core";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { ResourceActionConfig } from "@/types/resource";
import type { PendingConfirmAction } from "../types/table.types";

type TableCustomActionsMenuProps<T extends BaseRecord = BaseRecord> = {
  row: T;
  actions: ResourceActionConfig<T>[];
  onRequestConfirm: (action: PendingConfirmAction) => void;
};

const evaluateActionFlag = <T extends BaseRecord>(
  flag: boolean | ((row: T) => boolean) | undefined,
  row: T,
): boolean => (typeof flag === "function" ? flag(row) : Boolean(flag));

export const TableCustomActionsMenu = <T extends BaseRecord = BaseRecord>({
  row,
  actions,
  onRequestConfirm,
}: TableCustomActionsMenuProps<T>) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleActions = actions.filter(
    (action) => !evaluateActionFlag(action.hidden, row),
  );

  if (visibleActions.length === 0) {
    return null;
  }

  const handleActionClick = (action: ResourceActionConfig<T>) => {
    setMenuOpen(false);

    if (action.confirm) {
      const description =
        typeof action.confirm.description === "function"
          ? action.confirm.description(row)
          : (action.confirm.description ??
            `Are you sure you want to run "${action.label}"?`);

      onRequestConfirm({
        title: action.confirm.title ?? action.label,
        description,
        confirmLabel: action.confirm.confirmLabel ?? "Confirm",
        cancelLabel: action.confirm.cancelLabel ?? "Cancel",
        variant: action.variant === "destructive" ? "destructive" : "default",
        onConfirm: () => action.onClick(row),
      });
      return;
    }

    void action.onClick(row);
  };

  return (
    <Popover open={menuOpen} onOpenChange={setMenuOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="More actions"
            title="More actions"
          />
        }
      >
        <MoreHorizontal className="size-4" />
      </PopoverTrigger>

      <PopoverContent align="end" className="w-44 p-1">
        <div className="flex flex-col gap-0.5">
          {visibleActions.map((action) => {
            const Icon = action.icon;
            const isDisabled = evaluateActionFlag(action.disabled, row);

            return (
              <Button
                key={action.id}
                type="button"
                variant={
                  action.variant === "destructive" ? "destructive" : "ghost"
                }
                size="sm"
                disabled={isDisabled}
                onClick={() => handleActionClick(action)}
                className="w-full justify-start"
              >
                {Icon && <Icon className="size-4" />}
                <span>{action.label}</span>
              </Button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
};
