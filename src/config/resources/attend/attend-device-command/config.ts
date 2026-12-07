import { ResourceConfig } from "@/types/resource";
import { AttendDeviceCommandType } from "../../enums/attend-device-command-type";
import {
  attendDeviceCommandCreateSchema,
  attendDeviceCommandUpdateSchema,
} from "./schema";

export const attendDeviceCommandsResource = {
  name: "attend_device_commands",
  label: "Device Commands",
  primaryKey: "deviceCommandId",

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
      name: "description",
      label: "Description",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "commandType",
      label: "Command Type",
      type: "select",
      list: true,
      form: true,
      options: Object.values(AttendDeviceCommandType).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "devicecmd",
      label: "Device Command",
      type: "text",
      list: false,
      form: true,
      required: true,
    },
  ],
  schemas: {
    create: attendDeviceCommandCreateSchema,
    update: attendDeviceCommandUpdateSchema,
  },
} satisfies ResourceConfig;
