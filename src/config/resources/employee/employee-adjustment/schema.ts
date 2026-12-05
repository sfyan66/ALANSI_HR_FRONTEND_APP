import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const employeeAdjustmentBaseSchema = Type.Object({
  voucherId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  recordNo: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  mainAccountCode: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  subAccountCode: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  adjsDate: Type.String({
    format: "date",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  amount: Type.Number({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  iasUser: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  employeeId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
});

export const employeeAdjustmentCreateSchema = employeeAdjustmentBaseSchema;
export const employeeAdjustmentUpdateSchema = Type.Partial(employeeAdjustmentBaseSchema);
