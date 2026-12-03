import { Type } from "@sinclair/typebox";
import { LateCalculationMode } from "../../enums/late-calculation-mode";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const attendancePolicyBaseSchema = Type.Object({
  name: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  lateGraceMinutes: Type.Integer({
    minimum: 0,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  earlyLeaveGraceMinutes: Type.Integer({
    minimum: 0,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  lateCalculationMode: Type.Enum(LateCalculationMode, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  overtimeRequiresApproval: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
  missingPunchMode: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  allowAdjacentPunchReuse: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
  maxPeriodGapMinutes: Type.Integer({
    minimum: 0,
    errorMessage: defaultErrorMessages.numberMessage,
  }),
});

export const attendancePolicyCreateSchema = attendancePolicyBaseSchema;
export const attendancePolicyUpdateSchema = Type.Partial(attendancePolicyBaseSchema);
