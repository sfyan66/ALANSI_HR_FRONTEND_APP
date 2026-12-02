import { z } from "zod";

export const employeeSchema = z.object({
  departmentId: z.string().optional(),
  warehouseId: z.string().optional(),
  firstWorkingDay: z.date(),
  lastWorkingDay: z.date().optional(),
  isActive: z.boolean(),
  divisionId: z.string().min(1),
});
