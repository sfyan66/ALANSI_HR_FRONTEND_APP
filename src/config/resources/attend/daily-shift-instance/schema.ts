import { z } from "zod";
import { PeriodAttendanceStatus } from "../../enums/period-attendance-status";

export const dailyShiftInstanceSchema = z.object({
  attendUserId: z.string().min(1),
  workDate: z.date(),
  dailyAttendId: z.string().optional(),
  shiftPeriodId: z.string().optional(),
  periodNumber: z.number().int(),
  scheduledStart: z.date(),
  scheduledEnd: z.date(),
  lateGraceMinutes: z.number().int(),
  earlyLeaveGraceMinutes: z.number().int(),
  startMinute: z.number().int(),
  endMinute: z.number().int(),
  endDayOffset: z.number().int(),
  actualEntry: z.number().int().optional(),
  actualExit: z.number().int().optional(),
  lateMinutes: z.number().int(),
  earlyLeaveMinutes: z.number().int(),
  workedMinutes: z.number().int(),
  status: z.enum(PeriodAttendanceStatus),
  policySnapshot: z.record(z.string(), z.unknown()).optional(),
});
