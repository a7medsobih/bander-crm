import { apiClient } from "@/shared/api";

export const settingsRepository = {
  get: async () => (await apiClient.get("/admin/settings")).data.data.settings,
  update: async (payload) =>
    (await apiClient.patch("/admin/settings", payload)).data.data.settings,
};
