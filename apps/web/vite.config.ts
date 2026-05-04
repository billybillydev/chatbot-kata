import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { env } from "./app/config";

export default defineConfig({
  server: {
    allowedHosts: [env.HOST_URL],
    host: true,
    strictPort: true,
    port: env.PORT,
    watch: {
      usePolling: true,
    },
    proxy: {
      "/api": {
        target: env.API_URL,
        changeOrigin: true,
        secure: false,
        rewrite(path) {
          return path.replace(/^\/api/, "");
        },
      },
    },
  },
  plugins: [tsconfigPaths(), reactRouter()],
  resolve: {
    alias: {
      $: "/src",
    },
  },
});