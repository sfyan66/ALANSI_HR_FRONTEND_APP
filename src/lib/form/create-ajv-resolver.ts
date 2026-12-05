import type { Schema } from "ajv";
import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import { ajv } from "@/config/ajv";
import type {
  FieldValidator,
  FormMode,
  FormValidator,
  ResourceFieldConfig,
} from "@/types/resource";
import { resolveFieldPredicate } from "./form-defaults";
import {
  ajvFieldErrorsMapper,
  setNestedFieldError,
} from "./form-field-errors-mapper";

export type FieldValidatorEntry<TFieldValues extends FieldValues = FieldValues> =
  {
    name: string;
    validate: FieldValidator<TFieldValues>;
  };

export type CreateAjvResolverOptions<
  TFieldValues extends FieldValues = FieldValues,
> = {
  mode?: FormMode;
  validate?: FormValidator<TFieldValues>;
  fieldValidators?: FieldValidatorEntry<TFieldValues>[];
  fields?: ResourceFieldConfig<TFieldValues>[];
};

const getValueAtPath = (source: unknown, path: string): unknown => {
  const keys = path.split(".").filter(Boolean);
  let current: unknown = source;

  for (const key of keys) {
    if (
      current === null ||
      current === undefined ||
      typeof current !== "object"
    ) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }

  return current;
};

const runConfiguredFieldValidators = async <
  TFieldValues extends FieldValues = FieldValues,
>(
  fields: ResourceFieldConfig<TFieldValues>[],
  values: TFieldValues,
  mode: FormMode,
  errors: Record<string, unknown>,
  namePrefix = "",
): Promise<void> => {
  for (const field of fields) {
    if (field.form === false) continue;

    const isVisible = resolveFieldPredicate(
      field.visible,
      { mode, values },
      true,
    );
    if (!isVisible) continue;

    const fieldPath = namePrefix ? `${namePrefix}.${field.name}` : field.name;
    const fieldValue = getValueAtPath(values, fieldPath);

    if (field.validate) {
      const message = await field.validate(fieldValue, values, {
        mode,
        values,
      });

      if (message) {
        setNestedFieldError(errors, fieldPath, {
          type: "validate",
          message,
        });
      }
    }

    if (field.type === "object" && field.fields?.length) {
      await runConfiguredFieldValidators(
        field.fields as unknown as ResourceFieldConfig<TFieldValues>[],
        values,
        mode,
        errors,
        fieldPath,
      );
    }

    if (
      field.type === "array" &&
      field.itemFields?.length &&
      Array.isArray(fieldValue)
    ) {
      for (let index = 0; index < fieldValue.length; index++) {
        await runConfiguredFieldValidators(
          field.itemFields as unknown as ResourceFieldConfig<TFieldValues>[],
          values,
          mode,
          errors,
          `${fieldPath}.${index}`,
        );
      }
    }
  }
};

const hasAnyErrors = (errors: Record<string, unknown>): boolean =>
  Object.keys(errors).length > 0;

/**
 * Creates a React Hook Form resolver backed by AJV + ajv-errors,
 * optionally augmented with field-level and form-level custom validators.
 */
export const createAjvResolver = <
  TFieldValues extends FieldValues = FieldValues,
>(
  schema: Schema,
  options?: CreateAjvResolverOptions<TFieldValues>,
): Resolver<TFieldValues> => {
  const validateSchema = ajv.compile(schema);
  const mode = options?.mode ?? "create";

  return async (values) => {
    const valid = validateSchema(values);
    const errors: Record<string, unknown> = valid
      ? {}
      : (ajvFieldErrorsMapper<TFieldValues>(
          validateSchema.errors ?? [],
        ) as Record<string, unknown>);

    if (options?.fields?.length) {
      await runConfiguredFieldValidators(
        options.fields,
        values,
        mode,
        errors,
      );
    }

    if (options?.fieldValidators?.length) {
      for (const entry of options.fieldValidators) {
        const fieldValue = getValueAtPath(values, entry.name);
        const message = await entry.validate(fieldValue, values, {
          mode,
          values,
        });

        if (message) {
          setNestedFieldError(errors, entry.name, {
            type: "validate",
            message,
          });
        }
      }
    }

    if (options?.validate) {
      const formErrors = await options.validate(values, { mode });

      if (formErrors) {
        for (const [fieldPath, message] of Object.entries(formErrors)) {
          if (message) {
            setNestedFieldError(errors, fieldPath, {
              type: "validate",
              message,
            });
          }
        }
      }
    }

    if (!hasAnyErrors(errors)) {
      return {
        values,
        errors: {},
      };
    }

    return {
      values: {} as Record<string, never>,
      errors: errors as FieldErrors<TFieldValues>,
    };
  };
};
