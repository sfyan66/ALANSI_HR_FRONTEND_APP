import { Type } from "@sinclair/typebox";
import { PeriodAttendanceStatus } from "../../enums/period-attendance-status";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const dailyShiftInstanceBaseSchema = Type.Object({
  attendUserId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  workDate: Type.String({
    format: "date",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  dailyAttendId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  shiftPeriodId: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  periodNumber: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  scheduledStart: Type.String({
    format: "date-time",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  scheduledEnd: Type.String({
    format: "date-time",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  lateGraceMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  earlyLeaveGraceMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  startMinute: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  endMinute: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  endDayOffset: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  actualEntry: Type.Optional(
    Type.Integer({
      errorMessage: defaultErrorMessages.numberMessage,
    }),
  ),
  actualExit: Type.Optional(
    Type.Integer({
      errorMessage: defaultErrorMessages.numberMessage,
    }),
  ),
  lateMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  earlyLeaveMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  workedMinutes: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  status: Type.Enum(PeriodAttendanceStatus, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  policySnapshot: Type.Optional(
    Type.Record(Type.String(), Type.Unknown(), {
      errorMessage: defaultErrorMessages.objectMessage,
    }),
  ),
});

export const dailyShiftInstanceCreateSchema = dailyShiftInstanceBaseSchema;
export const dailyShiftInstanceUpdateSchema = Type.Partial(dailyShiftInstanceBaseSchema);
