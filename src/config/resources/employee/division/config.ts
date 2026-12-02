import { ResourceConfig } from "@/types/resource";
import { divisionSchema } from "./schema";

export const divisionsResource = {
  name: "divisions",
  label: "Divisions",
  primaryKey: "divisionId",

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
      list: true,
      form: true,
    },
  ],

  formSchema: divisionSchema,
} satisfies ResourceConfig;
