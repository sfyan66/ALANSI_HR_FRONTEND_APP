import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/table";
import {
  flexRender,
  type HeaderGroup,
  type RowData,
} from "@tanstack/react-table";

type Props<TData extends RowData> = {
  headerGroups: HeaderGroup<TData>[];
};

export const ResourceSorting = <TData extends RowData>({
  headerGroups,
}: Props<TData>) => {
  return (
    <TableHeader>
      {headerGroups.map((group) => (
        <TableRow key={group.id}>
          {group.headers.map((header) => {
            const sorted = header.column.getIsSorted();
            const canSort = header.column.getCanSort();

            return (
              <TableHead
                key={header.id}
                className={canSort ? "cursor-pointer select-none" : ""}
                onClick={
                  canSort ? header.column.getToggleSortingHandler() : undefined
                }
              >
                <span className="inline-flex items-center gap-2">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}

                  {canSort &&
                    (sorted === "asc" ? (
                      <ArrowUp className="size-4" />
                    ) : sorted === "desc" ? (
                      <ArrowDown className="size-4" />
                    ) : (
                      <ArrowUpDown className="size-4 opacity-50" />
                    ))}
                </span>
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
  );
};
