import { ResourceConfig } from "@/types/resource";
import { AttendDataSource } from "../../enums/attend-data-source";
import { attendUserCreateSchema, attendUserUpdateSchema } from "./schema";

export const attendUsersResource = {
  name: "attend_users",
  label: "Attendance Users",
  primaryKey: "attendUserId",

  fields: [
    {
      name: "deviceId",
      label: "Device",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "employeeId",
      label: "Employee",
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
    },
    {
      name: "pin",
      label: "PIN",
      type: "text",
      list: true,
      form: true,
      sortable: true,
      required: true,
    },
    { name: "name", label: "Name", type: "text", list: true, form: true },
    {
      name: "password",
      label: "Password",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "attGroup",
      label: "Attendance Group",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "rowData",
      label: "Raw Data",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "isActive",
      label: "Active",
      type: "boolean",
      list: true,
      form: true,
    },
  ],
  schemas: { create: attendUserCreateSchema, update: attendUserUpdateSchema },
} satisfies ResourceConfig;
