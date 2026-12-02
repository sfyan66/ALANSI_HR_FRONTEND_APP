import { z } from "zod";

export const employeeAccountSchema = z.object({
  mainAccountCode: z.string().min(1),
  accountCode: z.string().min(1),
  accountName: z.string().min(1),
  iasUser: z.string().min(1),
  employeeId: z.string().optional(),
});
