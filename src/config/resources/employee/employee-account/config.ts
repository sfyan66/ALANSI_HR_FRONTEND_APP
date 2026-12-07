import type { ResourceConfig } from "@/types/resource";
import {
  employeeAccountCreateSchema,
  employeeAccountUpdateSchema,
} from "./schema";

export const employeeAccountsResource = {
  name: "employee_accounts",
  label: "Employee Accounts",
  primaryKey: "empAccountId",

  fields: [
    {
      name: "mainAccountCode",
      label: "Main Account Code",
      type: "text",
      list: true,
      form: true,
      sortable: true,
    },
    {
      name: "accountCode",
      label: "Account Code",
      type: "text",
      list: true,
      form: true,
      sortable: true,
    },
    {
      name: "accountName",
      label: "Account Name",
      type: "text",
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
    create: employeeAccountCreateSchema,
    update: employeeAccountUpdateSchema,
  },
} satisfies ResourceConfig;
