import { useEffect, useId, useState } from "react";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { FieldOption } from "./types";

type AsyncRelationFieldProps = {
  label: string;
  value?: string | null;
  onChange: (value: string | null, option?: FieldOption) => void;

  loadOptions: (search: string) => Promise<FieldOption[]>;

  selectedOption?: FieldOption;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  className?: string;
  debounceMs?: number;
};

export const AsyncRelationField = ({
  label,
  value,
  onChange,
  loadOptions,
  selectedOption,
  placeholder = "Select a record",
  searchPlaceholder = "Search records...",
  emptyMessage = "No records found.",
  loadingMessage = "Loading...",
  disabled,
  required,
  error,
  className,
  debounceMs = 300,
}: AsyncRelationFieldProps) => {
  const id = useId();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [options, setOptions] = useState<FieldOption[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const result = await loadOptions(search);

        if (!cancelled) {
          setOptions(result);
        }
      } catch {
        if (!cancelled) {
          setOptions([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, debounceMs);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, search, loadOptions, debounceMs]);

  const selected =
    options.find((option) => option.value === value) ?? selectedOption;

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </Label>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              disabled={disabled}
              className="w-full justify-between font-normal"
            />
          }
        >
          <span className="truncate">{selected?.label ?? placeholder}</span>

          <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
        </PopoverTrigger>

        <PopoverContent className="w-(--radix-popover-trigger-width) p-0">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={searchPlaceholder}
              value={search}
              onValueChange={setSearch}
            />

            <CommandList>
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  {loadingMessage}
                </div>
              ) : (
                <>
                  <CommandEmpty>{emptyMessage}</CommandEmpty>

                  <CommandGroup>
                    {options.map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.value}
                        onSelect={() => {
                          onChange(option.value, option);
                          setOpen(false);
                          setSearch("");
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 size-4",
                            value === option.value
                              ? "opacity-100"
                              : "opacity-0",
                          )}
                        />
                        {option.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
};
