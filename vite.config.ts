import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { getLoadContext } from "@shopify/remix-oxygen";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "ES2020",
  },
  server: {
    middlewareMode: true,
  },
});
