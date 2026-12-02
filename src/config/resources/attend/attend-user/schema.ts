import { z } from "zod";
import { AttendDataSource } from "../../enums/attend-data-source";

export const attendUserSchema = z.object({
  deviceId: z.string().optional(),
  employeeId: z.string().optional(),
  source: z.enum(AttendDataSource),
  deviceSerial: z.string().min(1),
  pin: z.string().min(1),
  name: z.string().optional(),
  password: z.string().optional(),
  attGroup: z.string().optional(),
  rowData: z.string().optional(),
  isActive: z.boolean(),
});
