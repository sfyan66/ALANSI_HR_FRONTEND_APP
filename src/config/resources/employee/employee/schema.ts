import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const employeeBaseSchema = Type.Object({
  departmentId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  warehouseId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  firstWorkingDay: Type.String({
    format: "date",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  lastWorkingDay: Type.Optional(
    Type.String({
      format: "date",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
  isActive: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
  divisionId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
});

export const employeeCreateSchema = employeeBaseSchema;
export const employeeUpdateSchema = Type.Partial(employeeBaseSchema);
