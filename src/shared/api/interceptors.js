import { apiClient } from "./axios";

let unauthorizedHandler = null;
let handlingUnauthorized = false;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

apiClient.interceptors.request.use((config) => {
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
    const path = error.config?.url || "";
    const isAuthBootstrap =
      path.endsWith("/auth/login") || path.endsWith("/auth/me");

    if (
      error.response?.status === 401 &&
      !isAuthBootstrap &&
      !handlingUnauthorized
    ) {
      handlingUnauthorized = true;
      try {
        await unauthorizedHandler?.();
      } finally {
        handlingUnauthorized = false;
      }
    }
    return Promise.reject(error);
  },
);
