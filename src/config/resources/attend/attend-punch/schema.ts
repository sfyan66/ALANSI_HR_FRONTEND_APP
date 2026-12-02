import { z } from "zod";
import { AttendDataSource } from "../../enums/attend-data-source";

export const attendPunchSchema = z.object({
  attendUserId: z.string().optional(),
  source: z.enum(AttendDataSource),
  deviceSerial: z.string().min(1),
  pin: z.string(),
  punchedAt: z.date(),
  day: z.date(),
  time: z.string().min(1),
  timeInMinutes: z.number().int(),
  rowData: z.string().optional(),
});
