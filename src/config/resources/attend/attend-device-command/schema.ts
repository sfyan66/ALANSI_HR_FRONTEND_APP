import { z } from "zod";
import { AttendDeviceCommandType } from "../../enums/attend-device-command-type";

export const attendDeviceCommandSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  commandType: z.enum(AttendDeviceCommandType),
  devicecmd: z.string().min(1),
});
