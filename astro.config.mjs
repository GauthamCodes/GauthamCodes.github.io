import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"

// Static output (R14: every word of content present in built HTML).
// `site` enables canonical URLs + correct OG absolute URLs (§7).
// Phase 7 will switch `site` to the custom domain and add a CNAME.
export default defineConfig({
  site: "https://gauthamcodes.github.io",
  output: "static",
  integrations: [sitemap({ customPages: ["https://gauthamcodes.github.io/"], filter: (page) => !page.includes("/404") })],
})
