import { useState } from "react";
import type { BaseRecord } from "@refinedev/core";
import type {
  FormMode,
  ResourceFieldConfig,
  ResourceFormSection,
} from "@/types/resource";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FieldNodeRenderer } from "./resource-field-node";

type SectionGroupProps<T extends BaseRecord = BaseRecord> = {
  section: ResourceFormSection;
  fields: ResourceFieldConfig<T>[];
  formValues: Record<string, unknown>;
  mode: FormMode;
  disabled: boolean;
  fallbackColumns: 1 | 2;
};

export const SectionGroup = <T extends BaseRecord = BaseRecord>({
  section,
  fields,
  formValues,
  mode,
  disabled,
  fallbackColumns,
}: SectionGroupProps<T>) => {
  const [collapsed, setCollapsed] = useState(
    Boolean(section.collapsible && section.defaultCollapsed),
  );
  const gridColumns = section.columns ?? fallbackColumns;

  return (
    <section className="rounded-lg border bg-card p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <h3 className="text-base font-semibold leading-none">
            {section.title}
          </h3>
          {section.description && (
            <p className="text-sm text-muted-foreground">
              {section.description}
            </p>
          )}
        </div>

        {section.collapsible && (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-expanded={!collapsed}
            className="inline-flex items-center gap-1 rounded-md p-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ChevronDown
              className={cn(
                "size-4 transition-transform",
                collapsed && "-rotate-90",
              )}
            />
          </button>
        )}
      </div>

      {!collapsed && (
        <div
          className={cn(
            "grid gap-4",
            gridColumns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
          )}
        >
          {fields.map((field) => (
            <FieldNodeRenderer
              key={field.name}
              field={field}
              formValues={formValues}
              mode={mode}
              formDisabled={disabled}
              gridColumns={gridColumns}
            />
          ))}
        </div>
      )}
    </section>
  );
};
