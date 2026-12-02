"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ResourceConfig } from "@/types/resource";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ResourceFormProps = {
  resource: ResourceConfig;
  defaultValues?: Record<string, unknown>;
  onSubmitAction: (values: Record<string, unknown>) => void | Promise<void>;
  isLoading?: boolean;
};

export const ResourceForm = ({
  resource,
  defaultValues = {},
  onSubmitAction,
  isLoading = false,
}: ResourceFormProps) => {
  const fields = resource.fields.filter((field) => field.form);

  const form = useForm({
    resolver: resource.formSchema
      ? zodResolver(resource.formSchema)
      : undefined,
    defaultValues,
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    await onSubmitAction(values);
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {fields.map((field) => (
            <FormField
              key={field.name}
              control={form.control}
              name={field.name}
              render={({ field: input }) => (
                <FormItem>
                  <FormLabel>
                    {field.label}
                    {field.required && (
                      <span className="text-destructive"> *</span>
                    )}
                  </FormLabel>

                  <FormControl>
                    {field.type === "boolean" ? (
                      <Switch
                        checked={Boolean(input.value)}
                        onCheckedChange={input.onChange}
                      />
                    ) : field.type === "select" ? (
                      <Select
                        value={String(input.value ?? "")}
                        onValueChange={input.onChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={`Select ${field.label}`} />
                        </SelectTrigger>
                        <SelectContent>
                          {field.options?.map((option) => (
                            <SelectItem
                              key={option.value}
                              value={String(option.value)}
                            >
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        type={
                          field.type === "number"
                            ? "number"
                            : field.type === "date"
                              ? "date"
                              : "text"
                        }
                        {...input}
                        value={input.value == null ? "" : String(input.value)}
                        onChange={(event) => {
                          const value = event.target.value;

                          input.onChange(
                            field.type === "number" && value !== ""
                              ? Number(value)
                              : value,
                          );
                        }}
                      />
                    )}
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Form>
  );
};
