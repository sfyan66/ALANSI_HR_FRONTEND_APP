import { ResourceConfig } from "@/types/resource";
import { attendPunchCreateSchema, attendPunchUpdateSchema } from "./schema";
import { AttendDataSource } from "../../enums/attend-data-source";

export const attendPunchesResource = {
  name: "attend_punches",
  label: "Attendance Punches",
  primaryKey: "punchId",
  capabilities: {
    create: false,
    update: false,
    delete: false,
  },
  fields: [
    {
      name: "attendUserId",
      label: "Attendance User",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "source",
      label: "Source",
      type: "select",
      list: true,
      form: true,
      options: Object.values(AttendDataSource).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "deviceSerial",
      label: "Device Serial",
      type: "text",
      list: true,
      form: true,
      sortable: true,
      required: true,
    },
    { name: "pin", label: "PIN", type: "text", list: true, form: true },
    {
      name: "punchedAt",
      label: "Punched At",
      type: "date",
      list: true,
      form: true,
      sortable: true,
    },
    { name: "day", label: "Day", type: "date", list: true, form: true },
    { name: "time", label: "Time", type: "text", list: true, form: true },
    {
      name: "timeInMinutes",
      label: "Time in Minutes",
      type: "number",
      list: false,
      form: true,
    },
    {
      name: "rowData",
      label: "Raw Data",
      type: "text",
      list: false,
      form: true,
    },
  ],
  schemas: { create: attendPunchCreateSchema, update: attendPunchUpdateSchema },
} satisfies ResourceConfig;
