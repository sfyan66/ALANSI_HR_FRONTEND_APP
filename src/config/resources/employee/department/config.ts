import { ResourceConfig } from "@/types/resource";
import { departmentSchema } from "./schema";

export const departmentsResource = {
  name: "departments",
  label: "Departments",
  primaryKey: "departmentId",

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
      name: "divisionId",
      label: "Division",
      type: "text",
      list: true,
      form: true,
      required: true,
    },
  ],

  formSchema: departmentSchema,
} satisfies ResourceConfig;
