export const jobKeys = { all: ["jobs"], lists: () => [...jobKeys.all, "list"], list: (params) => [...jobKeys.lists(), params], detail: (id) => [...jobKeys.all, "detail", id] };
