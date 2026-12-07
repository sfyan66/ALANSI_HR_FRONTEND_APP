import { ResourceConfig } from "@/types/resource";
import {
  attendanceDeviceCreateSchema,
  attendanceDeviceUpdateSchema,
} from "./schema";
import { AttendanceDeviceModel } from "../../enums/attendance-device-model";

export const attendanceDevicesResource = {
  name: "attendance_devices",
  label: "Attendance Devices",
  primaryKey: "deviceId",

  fields: [
    {
      name: "divisionId",
      label: "Division",
      type: "text",
      list: true,
      form: true,
      required: true,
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
    {
      name: "deviceModel",
      label: "Device Model",
      type: "select",
      list: true,
      form: true,
      options: Object.values(AttendanceDeviceModel).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "position",
      label: "Position",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "deviceInfo",
      label: "Device Info",
      type: "text",
      list: false,
      form: true,
    },
  ],
  schemas: {
    create: attendanceDeviceCreateSchema,
    update: attendanceDeviceUpdateSchema,
  },
} satisfies ResourceConfig;
