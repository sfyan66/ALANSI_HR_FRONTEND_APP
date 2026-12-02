import {
  flexRender,
  type HeaderGroup,
  type RowData,
} from "@tanstack/react-table";

import { TableHeader, TableRow, TableHead } from "@/components/ui/table";

type Props<TData extends RowData> = {
  headerGroups: HeaderGroup<TData>[];
};

export const ResourceTableHeader = <TData extends RowData>({
  headerGroups,
}: Props<TData>) => {
  return (
    <TableHeader>
      {headerGroups.map((group) => (
        <TableRow key={group.id}>
          {group.headers.map((header) => (
            <TableHead key={header.id}>
              {header.isPlaceholder
                ? null
                : flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </TableHeader>
  );
};
