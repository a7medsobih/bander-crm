import { apiClient } from "./axios";
import { tokenStorage } from "./tokenStorage";

let unauthorizedHandler = null;
let handlingUnauthorized = false;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (typeof FormData !== "undefined" && config.data instanceof FormData) {
    // Let Axios/browser generate the multipart boundary for FormData requests.
    config.headers.delete?.("Content-Type");
    delete config.headers["Content-Type"];
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const isLogin =
      error.config?.method?.toLowerCase() === "post" &&
      error.config?.url === "/admin/v1/auth/login";
    if (error.response?.status === 401 && !isLogin && !handlingUnauthorized) {
      handlingUnauthorized = true;
      tokenStorage.clearToken();
      try {
        await unauthorizedHandler?.();
      } finally {
        handlingUnauthorized = false;
      }
    }
    return Promise.reject(error);
  },
);
