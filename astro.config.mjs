// @ts-check

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  // Canonical URLs, the sitemap and the RSS feed are all built from this.
  // blog.krishg.com does not currently answer: set SITE_URL if you deploy a copy.
  site: process.env.SITE_URL ?? "https://blog.krishg.com",

  // The old paginated URL for page 1.
  redirects: { '/1': '/' },

  integrations: [sitemap()],

  image: {
    layout: "constrained",
  },

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      fallbacks: ["Montserrat", "Poppins", "sans-serif"],
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      optimizedFallbacks: false,
      display: "swap",
    },
    {
      provider: fontProviders.google(),
      name: "Lexend",
      cssVariable: "--font-lexend",
      fallbacks: ["Inter", "sans-serif"],
      weights: ["400 700"],
      // Lexend has no italic: browsers slant the regular style.
      styles: ["normal"],
      subsets: ["latin"],
      display: "swap",
    },
  ],
});
