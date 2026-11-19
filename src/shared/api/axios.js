import axios from "axios";

const configuredBaseURL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5001/api/v1";

const baseURL = configuredBaseURL.replace(/\/$/, "").endsWith("/api/v1")
  ? configuredBaseURL.replace(/\/$/, "")
  : `${configuredBaseURL.replace(/\/$/, "")}/api/v1`;

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 30_000,
});
