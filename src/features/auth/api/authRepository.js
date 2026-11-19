import { apiClient } from "@/shared/api";

export const authRepository = {
  login: async (credentials) => (await apiClient.post("/admin/v1/auth/login", credentials)).data.data.accessToken,
  getMe: async () => (await apiClient.get("/admin/v1/auth/me")).data.data.admin,
  changePassword: async (payload) => {
    const { data } = await apiClient.patch("/admin/v1/auth/change-password", payload);
    return { message: data.message };
  },
  logout: async () => ({ message: (await apiClient.post("/admin/v1/auth/logout")).data.message }),
};
