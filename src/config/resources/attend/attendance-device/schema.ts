import { Type } from "@sinclair/typebox";
import { AttendanceDeviceModel } from "../../enums/attendance-device-model";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const attendanceDeviceBaseSchema = Type.Object({
  divisionId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  deviceSerial: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  deviceModel: Type.Enum(AttendanceDeviceModel, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  position: Type.String({
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  deviceInfo: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
});

export const attendanceDeviceCreateSchema = attendanceDeviceBaseSchema;
export const attendanceDeviceUpdateSchema = Type.Partial(attendanceDeviceBaseSchema);
