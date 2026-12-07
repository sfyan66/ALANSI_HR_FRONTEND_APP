import { ResourceConfig } from "@/types/resource";
import { DeviceCommandExecutionStatus } from "../../enums/device-command-execution-status";
import {
  deviceCommandExecutionCreateSchema,
  deviceCommandExecutionUpdateSchema,
} from "./schema";

export const deviceCommandExecutionsResource = {
  name: "device_command_executions",
  label: "Device Command Executions",
  primaryKey: "commandExecutionId",

  fields: [
    {
      name: "deviceId",
      label: "Device",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "deviceSerial",
      label: "Device Serial",
      type: "text",
      list: true,
      form: true,
    },
    { name: "command", label: "Command", type: "text", list: true, form: true },
    {
      name: "status",
      label: "Status",
      type: "select",
      list: true,
      form: true,
      options: Object.values(DeviceCommandExecutionStatus).map((value) => ({
        label: value,
        value,
      })),
    },
    {
      name: "requestCommandId",
      label: "Request Command ID",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "deviceResponseData",
      label: "Device Response",
      type: "text",
      list: false,
      form: false,
    },
    {
      name: "requestedAt",
      label: "Requested At",
      type: "date",
      list: true,
      form: false,
    },
    {
      name: "respondAt",
      label: "Responded At",
      type: "date",
      list: true,
      form: false,
    },
  ],
  schemas: {
    create: deviceCommandExecutionCreateSchema,
    update: deviceCommandExecutionUpdateSchema,
  },
} satisfies ResourceConfig;
