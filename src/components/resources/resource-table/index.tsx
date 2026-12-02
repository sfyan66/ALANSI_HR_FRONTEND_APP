"use client";

import { useMemo } from "react";
import { getCoreRowModel } from "@tanstack/react-table";
import { useTable } from "@refinedev/react-table";
import { Table } from "@/components/ui/table";
import { buildResourceColumns } from "./resource-table-columns";
import { ResourceTableHeader } from "./resource-table-header";
import { ResourceTableBody } from "./resource-table-body";
import { ResourceTablePagination } from "./resource-table-pagination";
import type { ResourceConfig } from "@/types/resource";

type Props = {
  resource: ResourceConfig;
};

export const ResourceTable = ({ resource }: Props) => {
  const columns = useMemo(() => buildResourceColumns(resource), [resource]);

  const {
    refineCore: {
      tableQuery,
      currentPage,
      setCurrentPage,
      pageSize,
      setPageSize,
      pageCount,
    },
    reactTable: { getRowModel, getHeaderGroups },
  } = useTable({
    columns,
    refineCoreProps: {
      resource: resource.name,
      pagination: {
        pageSize: 10,
      },
      sorters: {
        mode: "server",
      },
    },
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = getRowModel().rows;
  const headerGroups = getHeaderGroups();

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <ResourceTableHeader headerGroups={headerGroups} />

          <ResourceTableBody
            rows={rows}
            columnCount={columns.length}
            isLoading={tableQuery.isLoading}
          />
        </Table>
      </div>

      <ResourceTablePagination
        pageIndex={currentPage - 1}
        pageSize={pageSize}
        pageCount={pageCount}
        total={tableQuery.data?.total ?? 0}
        onPageChange={(page) => setCurrentPage(page + 1)}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};
