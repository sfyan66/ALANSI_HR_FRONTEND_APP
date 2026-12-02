import { z } from "zod";

export const shiftPeriodSchema = z.object({
  shiftTemplateId: z.string().min(1),
  startMinute: z.number().int().min(0).max(1439),
  endMinute: z.number().int().min(0).max(1439),
  endDayOffset: z.number().int().min(0),
  allowEarlyCheckIn: z.boolean(),
  earlyCheckInMinutes: z.number().int().min(0),
});
