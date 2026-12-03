import type { DataProvider } from "@refinedev/core";
import { getApiUrl } from "../config";
import { getList } from "./get-list";
import { getOne } from "./get-one";
import { create } from "./create-one";
import { update } from "./update-one";
import { deleteOne } from "./delete-one";

export type RemultCountResponse = {
  count: number;
};

export const dataProvider: DataProvider = {
  getList: getList,
  getOne: getOne,
  create: create,
  update: update,
  deleteOne: deleteOne,
  getApiUrl: getApiUrl,
};
