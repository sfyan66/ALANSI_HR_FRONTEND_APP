import { z } from "zod";
import { DeviceCommandExecutionStatus } from "../../enums/device-command-execution-status";

export const deviceCommandExecutionSchema = z.object({
  deviceId: z.string().optional(),
  deviceSerial: z.string(),
  command: z.string().min(1),
  status: z.enum(DeviceCommandExecutionStatus),
  requestCommandId: z.string().optional(),
  deviceResponseData: z.string().optional(),
  requestedAt: z.date().optional(),
  respondAt: z.date().optional(),
});
