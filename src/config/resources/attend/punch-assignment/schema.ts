import { Type } from "@sinclair/typebox";
import { PunchAssignmentRole } from "../../enums/punch-assignment-role";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const punchAssignmentBaseSchema = Type.Object({
  punchId: Type.Integer({
    errorMessage: defaultErrorMessages.numberMessage,
  }),
  dailyShiftInstanceId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  role: Type.Enum(PunchAssignmentRole, {
    errorMessage: defaultErrorMessages.enumMessage,
  }),
  isReused: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
});

export const punchAssignmentCreateSchema = punchAssignmentBaseSchema;
export const punchAssignmentUpdateSchema = Type.Partial(punchAssignmentBaseSchema);
