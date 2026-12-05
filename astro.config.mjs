// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Dirección pública del sitio publicada en Cloudflare (la usa Open Graph).
  site: "https://sebastianvaldezstudio.pages.dev",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
