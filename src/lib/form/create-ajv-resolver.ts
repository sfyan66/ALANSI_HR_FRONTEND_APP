import { Schema } from "ajv";
import { Resolver } from "react-hook-form";
import { ajvFieldErrorsMapper } from "./form-field-errors-mapper";
import { ajv } from "@/config/ajv";

export const createAjvResolver = (schema: Schema): Resolver<any> => {
  const validate = ajv.compile(schema);

  return async (values) => {
    const valid = validate(values);

    if (valid) {
      return {
        values,
        errors: {},
      };
    }

    return {
      values: {},
      errors: ajvFieldErrorsMapper(validate.errors ?? []),
    };
  };
};
