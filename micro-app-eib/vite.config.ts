import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import qiankunPlugin from "vite-plugin-qiankun";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), qiankunPlugin("micro-app-eib", { useDevMode: true })],
  server: {
    open: true,
    port: 3001,
    hmr: false,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
