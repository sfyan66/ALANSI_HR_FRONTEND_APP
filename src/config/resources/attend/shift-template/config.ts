import { ResourceConfig } from "@/types/resource";
import { shiftTemplateCreateSchema, shiftTemplateUpdateSchema } from "./schema";

export const shiftTemplatesResource = {
  name: "shift-templates",
  label: "Shift Templates",
  primaryKey: "shiftTemplateId",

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
      name: "isActive",
      label: "Active",
      type: "boolean",
      list: true,
      form: true,
    },
  ],
  schemas: {
    create: shiftTemplateCreateSchema,
    update: shiftTemplateUpdateSchema,
  },
} satisfies ResourceConfig;
