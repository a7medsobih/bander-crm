import { apiClient } from "@/shared/api";

export const contactMessageRepository = {
  list: async ({ page = 1, limit = 20, status, search } = {}) =>
    (await apiClient.get("/admin/contact-messages", { params: { page, limit, ...(status && { status }), ...(search && { search }) } })).data.data,
  unreadCount: async () => (await apiClient.get("/admin/contact-messages/unread-count")).data.data.count,
  get: async (id) => (await apiClient.get(`/admin/contact-messages/${id}`)).data.data.message,
  markAsRead: async (id) => (await apiClient.patch(`/admin/contact-messages/${id}/status`, { status: "read" })).data.data.message,
  remove: async (id) => (await apiClient.delete(`/admin/contact-messages/${id}`)).data,
};
