import { apiClient } from "@/shared/api";

const requireId = (id) => {
  if (!id || id === "undefined") throw new Error("A valid job ID is required.");
  return id;
};
export const jobRepository = {
  list: async ({
    page = 1,
    limit = 20,
    search,
    company,
    isOpen,
    isVisible,
  } = {}) =>
    (
      await apiClient.get("/admin/jobs", {
        params: {
          page,
          limit,
          ...(search && { search }),
          ...(company && { company }),
          ...(isOpen !== undefined && { isOpen }),
          ...(isVisible !== undefined && { isVisible }),
        },
      })
    ).data.data,
  get: async (id) =>
    (await apiClient.get(`/admin/jobs/${requireId(id)}`)).data.data.job,
  create: async (payload) =>
    (await apiClient.post("/admin/jobs", payload)).data.data.job,
  update: async ({ id, payload }) =>
    (await apiClient.patch(`/admin/jobs/${requireId(id)}`, payload)).data.data
      .job,
  remove: async (id) =>
    (await apiClient.delete(`/admin/jobs/${requireId(id)}`)).data,
};
