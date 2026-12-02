import { z } from "zod";
import { PunchAssignmentRole } from "../../enums/punch-assignment-role";

export const punchAssignmentSchema = z.object({
  punchId: z.number().int(),
  dailyShiftInstanceId: z.string().min(1),
  role: z.enum(PunchAssignmentRole),
  isReused: z.boolean(),
});
