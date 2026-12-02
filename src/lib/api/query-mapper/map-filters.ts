import type { CrudFilters } from "@refinedev/core";

const operatorMap: Record<string, string> = {
  eq: "",
  ne: ".ne",
  contains: ".contains",
  startswith: ".startsWith",
  endswith: ".endsWith",
  gt: ".gt",
  gte: ".gte",
  lt: ".lt",
  lte: ".lte",
  in: ".in",
  null: ".null",
};

export const mapFilters = (filters?: CrudFilters) => {
  const params: Record<string, string> = {};

  const processFilters = (items: CrudFilters) => {
    for (const filter of items) {
      if ("field" in filter) {
        const suffix = operatorMap[filter.operator];

        if (suffix === undefined) {
          throw new Error(
            `Unsupported Remult filter operator: ${filter.operator}`,
          );
        }

        const value = filter.value;

        if (filter.operator === "in") {
          params[`${filter.field}${suffix}`] = JSON.stringify(value);
        } else if (filter.operator === "null") {
          params[`${filter.field}${suffix}`] = String(value);
        } else {
          params[`${filter.field}${suffix}`] = String(value);
        }
      } else if (filter.operator === "and") {
        processFilters(filter.value);
      } else {
        throw new Error(
          "OR filters require a separate Remult __action=get implementation.",
        );
      }
    }
  };

  if (filters?.length) {
    processFilters(filters);
  }

  return params;
};
