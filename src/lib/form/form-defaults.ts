import type { BaseRecord } from "@refinedev/core";
import type { DefaultValues, FieldValues } from "react-hook-form";
import type {
  FieldContext,
  FieldOptionsResolver,
  FieldPredicate,
  FieldStringResolver,
  ResourceConfig,
  ResourceFieldConfig,
  ResourceFieldOption,
} from "@/types/resource";

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const deepMerge = (
  base: Record<string, unknown>,
  override?: Record<string, unknown>,
): Record<string, unknown> => {
  if (!override) return { ...base };

  const result: Record<string, unknown> = { ...base };

  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;

    if (isPlainObject(value) && isPlainObject(result[key])) {
      result[key] = deepMerge(result[key] as Record<string, unknown>, value);
    } else {
      result[key] = value;
    }
  }

  return result;
};

/**
 * Extracts default values declared on ResourceFieldConfig items recursively.
 */
export const extractFieldDefaultValues = <T = BaseRecord>(
  fields: ResourceFieldConfig<T>[],
): Record<string, unknown> => {
  const defaults: Record<string, unknown> = {};

  for (const field of fields) {
    if (field.form === false) continue;

    if (field.defaultValue !== undefined) {
      defaults[field.name] = field.defaultValue;
    } else if (field.type === "object" && field.fields?.length) {
      const nestedDefaults = extractFieldDefaultValues(field.fields);
      if (Object.keys(nestedDefaults).length > 0) {
        defaults[field.name] = nestedDefaults;
      }
    }
  }

  return defaults;
};

/**
 * Merges resource defaults, field defaults, defaultValues prop, and initialValues prop.
 * Precedence: initialValues > defaultValues > resource.defaultValues > field.defaultValue.
 */
export const buildResourceDefaultValues = <
  TFieldValues extends FieldValues = FieldValues,
>(
  resource: ResourceConfig<TFieldValues>,
  defaultValues?: Partial<TFieldValues>,
  initialValues?: Partial<TFieldValues>,
): DefaultValues<TFieldValues> => {
  const fieldDefaults = extractFieldDefaultValues(resource.fields);
  const withResourceDefaults = deepMerge(
    fieldDefaults,
    resource.defaultValues as Record<string, unknown> | undefined,
  );
  const withDefaultValuesProp = deepMerge(
    withResourceDefaults,
    defaultValues as Record<string, unknown> | undefined,
  );
  const merged = deepMerge(
    withDefaultValuesProp,
    initialValues as Record<string, unknown> | undefined,
  );

  return merged as DefaultValues<TFieldValues>;
};

/**
 * Filters form-enabled fields and performs a stable sort by `order`.
 */
export const getSortedFormFields = <T = BaseRecord>(
  fields: ResourceFieldConfig<T>[],
): ResourceFieldConfig<T>[] =>
  fields
    .map((field, index) => ({ field, index }))
    .filter(({ field }) => field.form !== false)
    .sort((a, b) => {
      const aOrder = a.field.order ?? Number.MAX_SAFE_INTEGER;
      const bOrder = b.field.order ?? Number.MAX_SAFE_INTEGER;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return a.index - b.index;
    })
    .map(({ field }) => field);

export const resolveFieldPredicate = <T = BaseRecord>(
  predicate: FieldPredicate<T> | undefined,
  context: FieldContext<T>,
  fallback = false,
): boolean => {
  if (predicate === undefined) return fallback;
  if (typeof predicate === "function") {
    return predicate(context.values, context);
  }
  return predicate;
};

export const resolveFieldString = <T = BaseRecord>(
  resolver: FieldStringResolver<T> | undefined,
  context: FieldContext<T>,
  fallback = "",
): string => {
  if (resolver === undefined) return fallback;
  if (typeof resolver === "function") {
    return resolver(context.values, context);
  }
  return resolver;
};

export const resolveFieldOptions = <T = BaseRecord>(
  resolver: FieldOptionsResolver<T> | undefined,
  context: FieldContext<T>,
): ResourceFieldOption[] => {
  if (!resolver) return [];
  if (typeof resolver === "function") {
    return resolver(context.values, context);
  }
  return resolver;
};
