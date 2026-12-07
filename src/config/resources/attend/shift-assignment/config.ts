import { ResourceConfig } from "@/types/resource";
import {
  shiftAssignmentCreateSchema,
  shiftAssignmentUpdateSchema,
} from "./schema";

export const shiftAssignmentsResource = {
  name: "shift_assignments",
  label: "Shift Assignments",
  primaryKey: "shiftAssigntId",

  fields: [
    {
      name: "attendUserId",
      label: "Attendance User",
      type: "text",
      list: true,
      form: true,
      required: true,
    },
    {
      name: "shiftTemplateId",
      label: "Shift Template",
      type: "text",
      list: true,
      form: true,
      required: true,
    },
    {
      name: "attendPolicyId",
      label: "Attendance Policy",
      type: "text",
      list: true,
      form: true,
      required: true,
    },
    {
      name: "effectiveFrom",
      label: "Effective From",
      type: "date",
      list: true,
      form: true,
      required: true,
    },
    {
      name: "effectiveTo",
      label: "Effective To",
      type: "date",
      list: true,
      form: true,
    },
  ],
  schemas: {
    create: shiftAssignmentCreateSchema,
    update: shiftAssignmentUpdateSchema,
  },
} satisfies ResourceConfig;
