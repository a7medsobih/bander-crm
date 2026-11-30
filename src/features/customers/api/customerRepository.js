import { apiClient } from "@/shared/api";

export const customerRepository = {
  list: async (params, signal) => (await apiClient.get("/customers", { params, signal })).data.data,
  get: async (id) => (await apiClient.get(`/customers/${id}`)).data.data.customer,
  timeline: async (id) => (await apiClient.get(`/customers/${id}/timeline`)).data.data.items,
  create: async (body) => (await apiClient.post("/customers", body)).data.data.customer,
  update: async ({ id, body }) => (await apiClient.patch(`/customers/${id}`, body)).data.data.customer,
  claim: async (id) => (await apiClient.post(`/customers/${id}/claim`)).data.data.customer,
  assign: async ({ id, assignedTo }) => (await apiClient.post(`/customers/${id}/assign`, { assignedTo })).data.data.customer,
  bulkAssign: async (body) => (await apiClient.post("/customers/bulk-assign", body)).data.data,
};
