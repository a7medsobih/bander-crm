import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL;

if (import.meta.env.DEV && !baseURL) {
  throw new Error(
    "VITE_API_BASE_URL is required to run the Bander Holding admin dashboard.",
  );
}

export const apiClient = axios.create({
  baseURL,
  timeout: 30_000,
});
