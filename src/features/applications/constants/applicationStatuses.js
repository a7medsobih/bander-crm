export const APPLICATION_STATUSES = [
  "pending",
  "reviewing",
  "shortlisted",
  "rejected",
  "accepted",
];

export const isApplicationStatus = (status) =>
  APPLICATION_STATUSES.includes(status);
