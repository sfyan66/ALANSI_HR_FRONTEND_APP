import { Type } from "@sinclair/typebox";
import { AttendDataSource } from "../../enums/attend-data-source";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const attendUserBaseSchema = Type.Object({
  deviceId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  employeeId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  source: Type.Enum(AttendDataSource, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  deviceSerial: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  pin: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  name: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  password: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  attGroup: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  rowData: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  isActive: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
});

export const attendUserCreateSchema = attendUserBaseSchema;
export const attendUserUpdateSchema = Type.Partial(attendUserBaseSchema);
