import { apiClient } from "@/shared/api";

const newsFromResponse = (response) =>
  response.data?.data?.news ?? response.data?.news ?? response.data?.data;
const requireNewsId = (id) => {
  if (!id || id === "undefined")
    throw new Error("A valid news ID is required.");
  return id;
};

export const newsRepository = {
  list: async ({ page = 1, limit = 20, status, category } = {}) =>
    (
      await apiClient.get("/admin/news", {
        params: {
          page,
          limit,
          ...(status && { status }),
          ...(category && { category }),
        },
      })
    ).data.data,
  get: async (id) =>
    newsFromResponse(await apiClient.get(`/admin/news/${requireNewsId(id)}`)),
  create: async (payload) =>
    newsFromResponse(await apiClient.post("/admin/news", payload)),
  update: async ({ id, payload }) =>
    newsFromResponse(
      await apiClient.patch(`/admin/news/${requireNewsId(id)}`, payload),
    ),
  updateStatus: async ({ id, status }) =>
    newsFromResponse(
      await apiClient.patch(`/admin/news/${requireNewsId(id)}/status`, {
        status,
      }),
    ),
  remove: async (id) =>
    (await apiClient.delete(`/admin/news/${requireNewsId(id)}`)).data,
};
