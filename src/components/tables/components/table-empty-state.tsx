"use client";

import { Inbox } from "lucide-react";
import type { ReactNode } from "react";
import { TableCell, TableRow } from "@/components/ui/table";

type TableEmptyStateProps = {
  colSpan: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyState?: ReactNode;
};

export const TableEmptyState = ({
  colSpan,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
  emptyState,
}: TableEmptyStateProps) => {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={Math.max(1, colSpan)} className="h-40 text-center">
        {emptyState ?? (
          <div className="flex flex-col items-center justify-center gap-2 py-6">
            <Inbox className="size-8 text-muted-foreground/60" />
            <p className="text-sm font-medium text-foreground">{emptyTitle}</p>
            {emptyDescription && (
              <p className="text-xs text-muted-foreground">
                {emptyDescription}
              </p>
            )}
          </div>
        )}
      </TableCell>
    </TableRow>
  );
};
