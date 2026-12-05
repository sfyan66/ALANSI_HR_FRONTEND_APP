"use client";

import type { BaseRecord } from "@refinedev/core";
import type { Column } from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ResourceTableColumnMeta } from "../types/table.types";

type TableColumnFilterInputProps<T extends BaseRecord = BaseRecord> = {
  column: Column<T, unknown>;
};

const ALL_VALUE = "__all__";

export const TableColumnFilterInput = <T extends BaseRecord = BaseRecord>({
  column,
}: TableColumnFilterInputProps<T>) => {
  const meta = column.columnDef.meta as ResourceTableColumnMeta<T> | undefined;
  const config = meta?.columnConfig;
  const label = typeof config?.header === "string" ? config.header : column.id;

  const currentValue = column.getFilterValue();
  const stringValue =
    currentValue === undefined || currentValue === null
      ? ""
      : String(currentValue);

  const filterType =
    config?.filterType ??
    (config?.type === "boolean"
      ? "boolean"
      : config?.type === "select"
        ? "select"
        : config?.type === "date"
          ? "date"
          : "text");

  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>

      {filterType === "boolean" ? (
        <Select
          value={stringValue || ALL_VALUE}
          onValueChange={(nextValue) =>
            column.setFilterValue(
              !nextValue || nextValue === ALL_VALUE ? undefined : nextValue,
            )
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>All</SelectItem>
            <SelectItem value="true">Yes</SelectItem>
            <SelectItem value="false">No</SelectItem>
          </SelectContent>
        </Select>
      ) : filterType === "select" && config?.options?.length ? (
        <Select
          value={stringValue || ALL_VALUE}
          onValueChange={(nextValue) =>
            column.setFilterValue(
              !nextValue || nextValue === ALL_VALUE ? undefined : nextValue,
            )
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>All</SelectItem>
            {config.options.map((option) => (
              <SelectItem
                key={String(option.value)}
                value={String(option.value)}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : (
        <Input
          type={filterType === "date" ? "date" : "text"}
          value={stringValue}
          onChange={(event) =>
            column.setFilterValue(event.target.value || undefined)
          }
          placeholder={`Filter ${label.toLowerCase()}...`}
        />
      )}
    </div>
  );
};
