import { apiClient } from "@/shared/api";

export const authRepository = {
  login: async (credentials) =>
    (await apiClient.post("/auth/login", credentials)).data.data.user,
  getMe: async () => (await apiClient.get("/auth/me")).data.data.user,
  changePassword: async (payload) => {
    const { data } = await apiClient.patch("/auth/password", payload);
    return { message: data.message };
  },
  logout: async () => ({
    message: (await apiClient.post("/auth/logout")).data.message,
  }),
};
