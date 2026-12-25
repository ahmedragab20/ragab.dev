import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://business.ragab.dev",
  output: "static",
  vite: {
    build: {
      // Keep the script and fonts as files, so the CSP in public/_headers needs no exceptions.
      assetsInlineLimit: 0,
    },
  },
});
