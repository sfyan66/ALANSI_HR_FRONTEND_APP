import { ResourceConfig } from "@/types/resource";
import { DailyAttendanceStatus } from "../../enums/daily-attendance-status";
import {
  dailyAttendanceCreateSchema,
  dailyAttendanceUpdateSchema,
} from "./schema";

export const dailyAttendancesResource = {
  name: "daily_attendances",
  label: "Daily Attendances",
  primaryKey: "dailyAttendId",

  fields: [
    {
      name: "attendUserId",
      label: "Attendance User",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "workDate",
      label: "Work Date",
      type: "date",
      list: true,
      form: true,
      sortable: true,
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      list: true,
      form: true,
      options: Object.values(DailyAttendanceStatus).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "scheduledMinutes",
      label: "Scheduled Minutes",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "workedMinutes",
      label: "Worked Minutes",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "lateMinutes",
      label: "Late Minutes",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "earlyLeaveMinutes",
      label: "Early Leave Minutes",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "overtimeMinutes",
      label: "Overtime Minutes",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "firstPunchAt",
      label: "First Punch",
      type: "date",
      list: true,
      form: false,
    },
    {
      name: "lastPunchAt",
      label: "Last Punch",
      type: "date",
      list: true,
      form: false,
    },
    {
      name: "calculationVersion",
      label: "Calculation Version",
      type: "number",
      list: false,
      form: false,
    },
    {
      name: "isManuallyAdjusted",
      label: "Manually Adjusted",
      type: "boolean",
      list: true,
      form: true,
    },
    {
      name: "adjustmentReason",
      label: "Adjustment Reason",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "adjustedBy",
      label: "Adjusted By",
      type: "text",
      list: false,
      form: false,
    },
    {
      name: "adjustedAt",
      label: "Adjusted At",
      type: "date",
      list: false,
      form: false,
    },
  ],
  schemas: {
    create: dailyAttendanceCreateSchema,
    update: dailyAttendanceUpdateSchema,
  },
} satisfies ResourceConfig;
