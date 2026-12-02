import { Button } from "@/components/ui/button";

type Props = {
  pageIndex: number;
  pageSize: number;
  pageCount: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export const ResourceTablePagination = ({
  pageIndex,
  pageSize,
  pageCount,
  total,
  onPageChange,
  onPageSizeChange,
}: Props) => {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">{total} records</p>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={pageIndex === 0}
          onClick={() => onPageChange(pageIndex - 1)}
        >
          Previous
        </Button>

        <span className="text-sm">
          Page {pageIndex + 1} of {Math.max(pageCount, 1)}
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={pageIndex + 1 >= pageCount}
          onClick={() => onPageChange(pageIndex + 1)}
        >
          Next
        </Button>

        <select
          className="h-9 rounded-md border bg-background px-2 text-sm"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
