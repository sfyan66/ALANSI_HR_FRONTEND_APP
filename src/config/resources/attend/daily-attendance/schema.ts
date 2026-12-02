import { z } from "zod";
import { DailyAttendanceStatus } from "../../enums/daily-attendance-status";

export const dailyAttendanceSchema = z.object({
  attendUserId: z.string().min(1),
  workDate: z.date(),
  status: z.enum(DailyAttendanceStatus),
  scheduledMinutes: z.number().int(),
  workedMinutes: z.number().int(),
  lateMinutes: z.number().int(),
  earlyLeaveMinutes: z.number().int(),
  overtimeMinutes: z.number().int(),
  firstPunchAt: z.date().optional(),
  lastPunchAt: z.date().optional(),
  calculationSnapshot: z.record(z.string(), z.unknown()).optional(),
  calculationVersion: z.number().int(),
  isManuallyAdjusted: z.boolean(),
  adjustmentReason: z.string().optional(),
  adjustedBy: z.string().optional(),
  adjustedAt: z.date().optional(),
});
