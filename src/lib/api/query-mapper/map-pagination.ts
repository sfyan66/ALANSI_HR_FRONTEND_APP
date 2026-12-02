import type { Pagination } from "@refinedev/core";

export const mapPagination = (pagination?: Pagination) => {
  if (!pagination || pagination.mode === "off") {
    return {};
  }

  const currentPage = pagination.currentPage ?? 1;
  const pageSize = pagination.pageSize ?? 10;

  return {
    _page: currentPage,
    _limit: pageSize,
  };
};
