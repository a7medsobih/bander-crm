import { apiClient } from "@/shared/api";

const unwrap = (response) => response.data?.data ?? response.data;

export const companyRepository = {
  async getCompanies(params, signal) {
    const response = await apiClient.get("/companies", { params, signal });
    const data = unwrap(response);
    const meta = data.pagination ?? response.data?.meta ?? data.meta ?? {};

    return {
      items: Array.isArray(data) ? data : data.items ?? [],
      page: meta.page ?? params.page,
      limit: meta.limit ?? params.limit,
      total: meta.total ?? 0,
    };
  },

  async getCompany(id) {
    const data = unwrap(await apiClient.get(`/companies/${id}`));
    return data.company ?? data;
  },

  async createCompany(payload) {
    const data = unwrap(await apiClient.post("/companies", payload));
    return data.company ?? data;
  },

  async updateCompany(id, payload) {
    const data = unwrap(await apiClient.patch(`/companies/${id}`, payload));
    return data.company ?? data;
  },
};
