import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// nasa does not allow browser requests from localhost (no Access-Control-Allow-Origin header)
// this proxy configuration allows us to make requests to /api which will be proxied to the nasa endpoint

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://data.nasa.gov",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
