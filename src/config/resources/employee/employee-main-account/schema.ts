import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const employeeMainAccountBaseSchema = Type.Object({
  mainAccountName: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  mainAccountCode: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
});

export const employeeMainAccountCreateSchema = employeeMainAccountBaseSchema;
export const employeeMainAccountUpdateSchema = Type.Partial(employeeMainAccountBaseSchema);
