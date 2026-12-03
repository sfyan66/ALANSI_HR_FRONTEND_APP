import type { ResourceConfig } from "@/types/resource";
import {
  employeeAdjustmentCreateSchema,
  employeeAdjustmentUpdateSchema,
} from "./schema";

export const employeeAdjustmentsResource = {
  name: "employee-adjustments",
  label: "Employee Adjustments",
  primaryKey: "empAdjsId",

  fields: [
    {
      name: "voucherId",
      label: "Voucher ID",
      type: "text",
      list: true,
      form: true,
      sortable: true,
    },
    {
      name: "recordNo",
      label: "Record No.",
      type: "number",
      list: true,
      form: true,
    },
    {
      name: "mainAccountCode",
      label: "Main Account Code",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "subAccountCode",
      label: "Sub Account Code",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "adjsDate",
      label: "Adjustment Date",
      type: "date",
      list: true,
      form: true,
      sortable: true,
    },
    {
      name: "amount",
      label: "Amount",
      type: "number",
      list: true,
      form: true,
      sortable: true,
    },
    {
      name: "iasUser",
      label: "IAS User",
      type: "text",
      list: true,
      form: true,
    },
    {
      name: "employeeId",
      label: "Employee",
      type: "text",
      list: true,
      form: true,
    },
  ],

  schemas: {
    create: employeeAdjustmentCreateSchema,
    update: employeeAdjustmentUpdateSchema,
  },
} satisfies ResourceConfig;
