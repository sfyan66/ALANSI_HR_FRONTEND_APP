import type { ResourceConfig } from "@/types/resource";
import { PunchAssignmentRole } from "../../enums/punch-assignment-role";
import {
  punchAssignmentCreateSchema,
  punchAssignmentUpdateSchema,
} from "./schema";

export const punchAssignmentsResource = {
  name: "punch_assignments",
  label: "Punch Assignments",
  primaryKey: "punchAssignId",

  fields: [
    { name: "punchId", label: "Punch", type: "number", list: true, form: true },
    {
      name: "dailyShiftInstanceId",
      label: "Daily Shift Instance",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      list: true,
      form: true,
      options: Object.values(PunchAssignmentRole).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "isReused",
      label: "Reused",
      type: "boolean",
      list: true,
      form: true,
    },
  ],
  schemas: {
    create: punchAssignmentCreateSchema,
    update: punchAssignmentUpdateSchema,
  },
} satisfies ResourceConfig;
