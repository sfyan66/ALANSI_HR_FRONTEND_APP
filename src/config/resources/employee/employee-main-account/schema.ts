import { z } from "zod";

export const employeeMainAccountSchema = z.object({
  mainAccountName: z.string().min(1),
  mainAccountCode: z.string().min(1),
});
