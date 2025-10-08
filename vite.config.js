import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  // KHỐI CẤU HÌNH SERVER QUAN TRỌNG
  server: {
    port: 3001, // Cấu hình port cho Frontend
    // Cấu hình Proxy để chuyển tiếp yêu cầu /api sang Backend Server
    proxy: {
      "/api": {
        target: "http://localhost:3000", // Địa chỉ của Backend Server
        changeOrigin: true,
      },
    },
  },
});
