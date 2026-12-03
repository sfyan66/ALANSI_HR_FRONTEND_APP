import { Type } from "@sinclair/typebox";
import { defaultErrorMessages } from "@/constants/default-error-messages";

export const divisionBaseSchema = Type.Object({
  name: Type.String({
    minLength: 1,
    errorMessage: defaultErrorMessages.stringMessage,
  }),
  description: Type.Optional(
    Type.String({
      errorMessage: defaultErrorMessages.stringMessage,
    }),
  ),
});

export const divisionCreateSchema = divisionBaseSchema;
export const divisionUpdateSchema = Type.Partial(divisionBaseSchema);
