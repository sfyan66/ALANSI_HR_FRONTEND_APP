import { z } from "zod";

export const divisionSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
});
