import { Type } from "@sinclair/typebox";
import { AttendDeviceCommandType } from "../../enums/attend-device-command-type";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const attendDeviceCommandBaseSchema = Type.Object({
  name: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  description: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  commandType: Type.Enum(AttendDeviceCommandType, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  devicecmd: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
});

export const attendDeviceCommandCreateSchema = attendDeviceCommandBaseSchema;
export const attendDeviceCommandUpdateSchema = Type.Partial(
  attendDeviceCommandBaseSchema,
);
