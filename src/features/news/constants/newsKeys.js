export const newsKeys = {
  all: ["news"],
  lists: () => [...newsKeys.all, "list"],
  list: (params) => [...newsKeys.lists(), params],
  details: () => [...newsKeys.all, "detail"],
  detail: (id) => [...newsKeys.details(), id],
};
