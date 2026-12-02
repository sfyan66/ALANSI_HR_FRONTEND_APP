import { z } from "zod";
import { AttendanceDeviceModel } from "../../enums/attendance-device-model";

export const attendanceDeviceSchema = z.object({
  divisionId: z.string().min(1),
  deviceSerial: z.string().min(1),
  deviceModel: z.nativeEnum(AttendanceDeviceModel),
  position: z.string(),
  deviceInfo: z.string().optional(),
});
