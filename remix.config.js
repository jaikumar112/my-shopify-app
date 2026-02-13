import { defineConfig } from "@remix-run/dev";
import { remixFlatRoutes } from "remix-flat-routes";

export default defineConfig({
  serverModuleFormat: "esm",
  server: undefined,
  ignoredRouteFiles: ["**/*.css", "**/*.test.{js,jsx,ts,tsx}"],
  routes: async (defineRoutes) => {
    return remixFlatRoutes(defineRoutes);
  },
});
