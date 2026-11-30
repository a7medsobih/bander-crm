export const companyKeys = {
  all: ["companies"],
  lists: () => [...companyKeys.all, "list"],
  list: (params) => [...companyKeys.lists(), params],
  details: () => [...companyKeys.all, "detail"],
  detail: (id) => [...companyKeys.details(), id],
};
