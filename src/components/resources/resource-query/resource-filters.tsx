import type { ResourceConfig } from "@/types/resource";
import { Input } from "@/components/ui/input";

type Props = {
  resource: ResourceConfig;
  values: Record<string, unknown>;
  onChange: (field: string, value: unknown) => void;
};

const fn = () => (args: string[]) => args.length;

export const ResourceFilters = ({ resource, values, onChange }: Props) => {
  const fields = resource.fields.filter((field) => field.filterable);

  if (!fields.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {fields.map((field) => {
        const value = values[field.name] ?? "";

        if (field.type === "select") {
          return (
            <select
              key={field.name}
              value={String(value)}
              onChange={(event) => onChange(field.name, event.target.value)}
              className="h-10 rounded-md border bg-background px-3 text-sm"
            >
              <option value="">All {field.label}</option>
              {field.options?.map((option) => (
                <option key={option.value} value={String(option.value)}>
                  {option.label}
                </option>
              ))}
            </select>
          );
        }

        if (field.type === "boolean") {
          return (
            <select
              key={field.name}
              value={String(value)}
              onChange={(event) => {
                const nextValue = event.target.value;
                onChange(
                  field.name,
                  nextValue === "" ? "" : nextValue === "true",
                );
              }}
              className="h-10 rounded-md border bg-background px-3 text-sm"
            >
              <option value="">All {field.label}</option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          );
        }

        return (
          <Input
            key={field.name}
            type={
              field.type === "number"
                ? "number"
                : field.type === "date"
                  ? "date"
                  : "text"
            }
            value={String(value)}
            onChange={(event) => {
              const nextValue = event.target.value;
              onChange(
                field.name,
                field.type === "number" && nextValue !== ""
                  ? Number(nextValue)
                  : nextValue,
              );
            }}
            placeholder={field.label}
            className="w-auto min-w-40"
          />
        );
      })}
    </div>
  );
};
