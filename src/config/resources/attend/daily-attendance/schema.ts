import { Type } from "@sinclair/typebox";
import { DailyAttendanceStatus } from "../../enums/daily-attendance-status";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const dailyAttendanceBaseSchema = Type.Object({
  attendUserId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  workDate: Type.String({
    format: "date",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  status: Type.Enum(DailyAttendanceStatus, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  scheduledMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  workedMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  lateMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  earlyLeaveMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  overtimeMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  firstPunchAt: Type.Optional(
    Type.String({
      format: "date-time",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
  lastPunchAt: Type.Optional(
    Type.String({
      format: "date-time",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
  calculationSnapshot: Type.Optional(
    Type.Record(Type.String(), Type.Unknown(), {
      errorMessage: defaultErrorMessages.objectMessage,
    }),
  ),
  calculationVersion: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  isManuallyAdjusted: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
  adjustmentReason: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  adjustedBy: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  adjustedAt: Type.Optional(
    Type.String({
      format: "date-time",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
});

export const dailyAttendanceCreateSchema = dailyAttendanceBaseSchema;
export const dailyAttendanceUpdateSchema = Type.Partial(dailyAttendanceBaseSchema);
