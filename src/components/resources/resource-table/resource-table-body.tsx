import { flexRender, type Row, type RowData } from "@tanstack/react-table";

import { TableBody, TableRow, TableCell } from "@/components/ui/table";

type Props<TData extends RowData> = {
  rows: Row<TData>[];
  columnCount: number;
  isLoading: boolean;
};

export const ResourceTableBody = <TData extends RowData>({
  rows,
  columnCount,
  isLoading,
}: Props<TData>) => {
  if (isLoading) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={columnCount} className="text-center">
            Loading...
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (!rows.length) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={columnCount} className="text-center">
            No records found.
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id}>
          {row.getVisibleCells().map((cell) => (
            <TableCell key={cell.id}>
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
};
