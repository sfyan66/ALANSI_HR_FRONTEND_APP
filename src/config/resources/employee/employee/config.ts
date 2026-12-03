import type { ResourceConfig } from "@/types/resource";
import { employeeCreateSchema, employeeUpdateSchema } from "./schema";

export const employeesResource = {
  name: "employees",
  label: "Employees",
  primaryKey: "employeeId",

  fields: [
    {
      name: "departmentId",
      label: "Department",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "warehouseId",
      label: "Warehouse",
      type: "text",
      list: false,
      form: true,
    },
    {
      name: "firstWorkingDay",
      label: "First Working Day",
      type: "date",
      list: true,
      form: true,
      sortable: true,
      required: true,
    },
    {
      name: "lastWorkingDay",
      label: "Last Working Day",
      type: "date",
      list: true,
      form: true,
    },
    {
      name: "isActive",
      label: "Active",
      type: "boolean",
      list: true,
      form: true,
    },
    {
      name: "divisionId",
      label: "Division",
      type: "text",
      list: true,
      form: true,
      required: true,
    },
  ],

  schemas: { create: employeeCreateSchema, update: employeeUpdateSchema },
} satisfies ResourceConfig;
