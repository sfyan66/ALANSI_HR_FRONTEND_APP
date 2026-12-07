import { ResourceConfig } from "@/types/resource";
import { shiftPeriodCreateSchema, shiftPeriodUpdateSchema } from "./schema";

export const shiftPeriodsResource = {
  name: "shift_periods",
  label: "Shift Periods",
  primaryKey: "shiftPeriodId",

  fields: [
    {
      name: "shiftTemplateId",
      label: "Shift Template",
      type: "text",
      list: true,
      form: true,
      required: true,
    },
    {
      name: "startMinute",
      label: "Start Minute",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "endMinute",
      label: "End Minute",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "endDayOffset",
      label: "End Day Offset",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "allowEarlyCheckIn",
      label: "Allow Early Check-in",
      type: "boolean",
      list: true,
      form: true,
    },
    {
      name: "earlyCheckInMinutes",
      label: "Early Check-in Minutes",
      type: "number",
      list: true,
      form: true,
    },
  ],
  schemas: { create: shiftPeriodCreateSchema, update: shiftPeriodUpdateSchema },
} satisfies ResourceConfig;
