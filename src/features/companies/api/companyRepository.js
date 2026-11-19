import { apiClient } from "@/shared/api";

export const companyRepository = {
  list: async ({ page = 1, limit = 20 } = {}) =>
    (await apiClient.get("/admin/companies", { params: { page, limit } })).data.data,
  get: async (id) =>
    (await apiClient.get(`/admin/companies/${id}`)).data.data.company,
  create: async (payload) =>
    (await apiClient.post("/admin/companies", payload)).data.data.company,
  update: async ({ id, payload }) =>
    (await apiClient.patch(`/admin/companies/${id}`, payload)).data.data.company,
  toggle: async (id) =>
    (await apiClient.patch(`/admin/companies/${id}/toggle`)).data.data.company,
  reorder: async (companies) =>
    (await apiClient.patch("/admin/companies/reorder", companies)).data,
  remove: async (id) => (await apiClient.delete(`/admin/companies/${id}`)).data,
};
