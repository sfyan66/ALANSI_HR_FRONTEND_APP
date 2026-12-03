import type { ResourceConfig } from "@/types/resource";
import {
  employeeMainAccountCreateSchema,
  employeeMainAccountUpdateSchema,
} from "./schema";

export const employeeMainAccountsResource = {
  name: "employee-main-accounts",
  label: "Employee Main Accounts",
  primaryKey: "mainAccountId",

  fields: [
    {
      name: "mainAccountName",
      label: "Main Account Name",
      type: "text",
      list: true,
      form: true,
      sortable: true,
      required: true,
    },
    {
      name: "mainAccountCode",
      label: "Main Account Code",
      type: "text",
      list: true,
      form: true,
      sortable: true,
      required: true,
    },
  ],

  schemas: {
    create: employeeMainAccountCreateSchema,
    update: employeeMainAccountUpdateSchema,
  },
} satisfies ResourceConfig;
