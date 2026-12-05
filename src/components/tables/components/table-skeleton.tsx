"use client";

import { TableCell, TableRow } from "@/components/ui/table";

type TableSkeletonProps = {
  columnsCount: number;
  rowsCount?: number;
};

export const TableSkeleton = ({
  columnsCount,
  rowsCount = 5,
}: TableSkeletonProps) => {
  const safeCols = Math.max(1, columnsCount);
  const safeRows = Math.max(1, rowsCount);

  return (
    <>
      {Array.from({ length: safeRows }).map((_, rowIndex) => (
        <TableRow key={rowIndex} aria-hidden="true">
          {Array.from({ length: safeCols }).map((__, colIndex) => (
            <TableCell key={colIndex}>
              <div className="h-4 w-full max-w-[140px] animate-pulse rounded bg-muted" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
};
