import { z } from "zod";

export const departmentSchema = z.object({
  name: z.string().min(1),
  divisionId: z.string().min(1),
});
