import { z } from "zod";
import { LateCalculationMode } from "../../enums/late-calculation-mode";

export const attendancePolicySchema = z.object({
  name: z.string().min(1),
  lateGraceMinutes: z.number().int().min(0),
  earlyLeaveGraceMinutes: z.number().int().min(0),
  lateCalculationMode: z.enum(LateCalculationMode),
  overtimeRequiresApproval: z.boolean(),
  missingPunchMode: z.string().min(1),
  allowAdjacentPunchReuse: z.boolean(),
  maxPeriodGapMinutes: z.number().int().min(0),
});
