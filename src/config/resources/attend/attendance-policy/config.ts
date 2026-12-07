import type { ResourceConfig } from "@/types/resource";
import { LateCalculationMode } from "../../enums/late-calculation-mode";
import {
  attendancePolicyCreateSchema,
  attendancePolicyUpdateSchema,
} from "./schema";

export const attendancePoliciesResource = {
  name: "attendance_policies",
  label: "Attendance Policies",
  primaryKey: "attendPolicyId",

  fields: [
    {
      name: "name",
      label: "Name",
      type: "text",
      list: true,
      form: true,
      sortable: true,
      required: true,
    },
    {
      name: "lateGraceMinutes",
      label: "Late Grace (Minutes)",
      type: "number",
      list: true,
      form: true,
      required: true,
    },
    {
      name: "earlyLeaveGraceMinutes",
      label: "Early Leave Grace (Minutes)",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "lateCalculationMode",
      label: "Late Calculation Mode",
      type: "select",
      list: true,
      form: true,
      options: Object.values(LateCalculationMode).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "overtimeRequiresApproval",
      label: "Overtime Requires Approval",
      type: "boolean",
      list: true,
      form: true,
    },
    {
      name: "missingPunchMode",
      label: "Missing Punch Mode",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "allowAdjacentPunchReuse",
      label: "Allow Adjacent Punch Reuse",
      type: "boolean",
      list: true,
      form: true,
    },
    {
      name: "maxPeriodGapMinutes",
      label: "Max Period Gap (Minutes)",
      type: "number",
      list: true,
      form: true,
    },
  ],
  schemas: {
    create: attendancePolicyCreateSchema,
    update: attendancePolicyUpdateSchema,
  },
} satisfies ResourceConfig;
