import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const shiftAssignmentBaseSchema = Type.Object({
  attendUserId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  shiftTemplateId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  attendPolicyId: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  effectiveFrom: Type.String({
    format: "date",
    errorMessage: defaultErrorMessages.dateMessage,
  }),
  effectiveTo: Type.Optional(
    Type.String({
      format: "date",
      errorMessage: defaultErrorMessages.dateMessage,
    }),
  ),
});

export const shiftAssignmentCreateSchema = shiftAssignmentBaseSchema;
export const shiftAssignmentUpdateSchema = Type.Partial(shiftAssignmentBaseSchema);
