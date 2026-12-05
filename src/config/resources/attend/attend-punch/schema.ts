import { Type } from "@sinclair/typebox";
import { AttendDataSource } from "../../enums/attend-data-source";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const attendPunchBaseSchema = Type.Object({
  attendUserId: Type.Optional(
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
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  punchedAt: Type.String({
    format: "date-time",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  day: Type.String({
    format: "date",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  time: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  timeInMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  rowData: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
});

export const attendPunchCreateSchema = attendPunchBaseSchema;
export const attendPunchUpdateSchema = Type.Partial(attendPunchBaseSchema);
