import { apiClient } from "@/shared/api";

export const teamRepository = {
  list: async ({ page = 1, limit = 20 } = {}) =>
    (await apiClient.get("/admin/team", { params: { page, limit } })).data.data,
  get: async (id) =>
    (await apiClient.get(`/admin/team/${id}`)).data.data.member,
  create: async (payload) =>
    (await apiClient.post("/admin/team", payload)).data.data.member,
  update: async ({ id, payload }) =>
    (await apiClient.patch(`/admin/team/${id}`, payload)).data.data.member,
  toggle: async (id) =>
    (await apiClient.patch(`/admin/team/${id}/toggle`)).data.data.member,
  reorder: async (members) =>
    (await apiClient.patch("/admin/team/reorder", members)).data,
  remove: async (id) => (await apiClient.delete(`/admin/team/${id}`)).data,
  uploadMedia: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return (await apiClient.post("/admin/media/upload", formData)).data.data
      .media;
  },
};
