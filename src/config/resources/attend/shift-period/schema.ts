import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const shiftPeriodBaseSchema = Type.Object({
  shiftTemplateId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  startMinute: Type.Integer({
    minimum: 0,
    maximum: 1439,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  endMinute: Type.Integer({
    minimum: 0,
    maximum: 1439,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  endDayOffset: Type.Integer({
    minimum: 0,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  allowEarlyCheckIn: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
  earlyCheckInMinutes: Type.Integer({
    minimum: 0,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
});

export const shiftPeriodCreateSchema = shiftPeriodBaseSchema;
export const shiftPeriodUpdateSchema = Type.Partial(shiftPeriodBaseSchema);
