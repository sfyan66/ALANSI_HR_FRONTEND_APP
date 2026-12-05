import { Type } from "@sinclair/typebox";
import { DeviceCommandExecutionStatus } from "../../enums/device-command-execution-status";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const deviceCommandExecutionBaseSchema = Type.Object({
  deviceId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  deviceSerial: Type.String({
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  command: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  status: Type.Enum(DeviceCommandExecutionStatus, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  requestCommandId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  deviceResponseData: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  requestedAt: Type.Optional(
    Type.String({
      format: "date-time",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
  respondAt: Type.Optional(
    Type.String({
      format: "date-time",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
});

export const deviceCommandExecutionCreateSchema = deviceCommandExecutionBaseSchema;
export const deviceCommandExecutionUpdateSchema = Type.Partial(deviceCommandExecutionBaseSchema);
