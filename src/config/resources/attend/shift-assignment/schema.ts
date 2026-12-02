import { z } from "zod";

export const shiftAssignmentSchema = z.object({
  attendUserId: z.string().min(1),
  shiftTemplateId: z.string().min(1),
  attendPolicyId: z.string().min(1),
  effectiveFrom: z.date(),
  effectiveTo: z.date().optional(),
});
