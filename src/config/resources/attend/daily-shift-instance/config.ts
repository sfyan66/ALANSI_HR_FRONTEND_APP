import { ResourceConfig } from "@/types/resource";
import { PeriodAttendanceStatus } from "../../enums/period-attendance-status";
import {
  dailyShiftInstanceCreateSchema,
  dailyShiftInstanceUpdateSchema,
} from "./schema";

export const dailyShiftInstancesResource = {
  name: "daily-shift-instances",
  label: "Daily Shift Instances",
  primaryKey: "dailyShiftInstanceId",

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
    },
    {
      name: "dailyAttendId",
      label: "Daily Attendance",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "shiftPeriodId",
      label: "Shift Period",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "periodNumber",
      label: "Period Number",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "scheduledStart",
      label: "Scheduled Start",
      type: "date",
      list: true,
      form: true,
    },
    {
      name: "scheduledEnd",
      label: "Scheduled End",
      type: "date",
      list: true,
      form: true,
    },
    {
      name: "lateGraceMinutes",
      label: "Late Grace",
      type: "number",
      list: false,
      form: true,
    },
    {
      name: "earlyLeaveGraceMinutes",
      label: "Early Leave Grace",
      type: "number",
      list: false,
      form: true,
    },
    {
      name: "startMinute",
      label: "Start Minute",
      type: "number",
      list: false,
      form: true,
    },
    {
      name: "endMinute",
      label: "End Minute",
      type: "number",
      list: false,
      form: true,
    },
    {
      name: "endDayOffset",
      label: "End Day Offset",
      type: "number",
      list: false,
      form: true,
    },
    {
      name: "actualEntry",
      label: "Actual Entry",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "actualExit",
      label: "Actual Exit",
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
      name: "workedMinutes",
      label: "Worked Minutes",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      list: true,
      form: true,
      options: Object.values(PeriodAttendanceStatus).map((value) => ({
        label: value,
        value,
      })),
    },
  ],
  schemas: {
    create: dailyShiftInstanceCreateSchema,
    update: dailyShiftInstanceUpdateSchema,
  },
} satisfies ResourceConfig;
