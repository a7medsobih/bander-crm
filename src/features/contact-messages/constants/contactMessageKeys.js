export const contactMessageKeys = {
  all: ["contact-messages"],
  lists: () => [...contactMessageKeys.all, "list"],
  list: (params) => [...contactMessageKeys.lists(), params],
  details: () => [...contactMessageKeys.all, "detail"],
  detail: (id) => [...contactMessageKeys.details(), id],
  unreadCount: () => [...contactMessageKeys.all, "unread-count"],
};
