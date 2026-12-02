import { z } from "zod";

export const employeeAdjustmentSchema = z.object({
  voucherId: z.string().min(1),
  recordNo: z.number().int(),
  mainAccountCode: z.string().min(1),
  subAccountCode: z.string().min(1),
  adjsDate: z.date(),
  amount: z.number(),
  iasUser: z.string().min(1),
  employeeId: z.string().optional(),
});
