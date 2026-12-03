import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const departmentBaseSchema = Type.Object({
  name: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  divisionId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
});

export const departmentCreateSchema = departmentBaseSchema;
export const departmentUpdateSchema = Type.Partial(departmentBaseSchema);
