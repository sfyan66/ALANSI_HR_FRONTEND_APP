import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const shiftTemplateBaseSchema = Type.Object({
  name: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  description: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
  isActive: Type.Boolean({
    errorMessage: defaultErrorMessages.booleanMessage,
  }),
});

export const shiftTemplateCreateSchema = shiftTemplateBaseSchema;
export const shiftTemplateUpdateSchema = Type.Partial(shiftTemplateBaseSchema);
