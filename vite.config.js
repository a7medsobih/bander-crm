import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router/") ||
            id.includes("node_modules/react-router-dom/") ||
            id.includes("node_modules/scheduler/")
          ) return "react";
          if (id.includes("radix-ui")) return "radix";
          if (id.includes("@tanstack")) return "query";
          if (id.includes("i18next")) return "i18n";
          return "vendor";
        },
      },
    },
  },
  // server: {
  //   port: 3000,
  //   proxy: {
  //     "/api": {
  //       target: "http://smartcity.tryasp.net",
  //       changeOrigin: true,
  //       secure: false,
  //     },
  //   },
  // },
});
