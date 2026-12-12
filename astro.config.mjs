import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"

// The home page is the static public/index.html; public/404.html is the not-found page.
// The old multi-page site is retired: each old address redirects to its section on the home page,
// so links already shared (LinkedIn posts, search results) still land somewhere useful.
const home = "https://gauthamcodes.github.io/"
export default defineConfig({
  site: "https://gauthamcodes.github.io",
  output: "static",
  redirects: {
    "/code": "/#work",
    "/education": "/#education",
    "/experience": "/#experience",
    "/notes": "/#notes",
    "/log": "/#notes",
    "/systems": "/#work",
    "/systems/paamb": "/#paamb",
    "/systems/coco": "/#coco",
    "/systems/isro": "/#isro",
    "/systems/lerobot": "/#work",
    "/systems/turtlebot": "/#work",
    "/systems/uav": "/#work",
    "/systems/ap-agent": "/#work",
  },
  integrations: [sitemap({ customPages: [home], filter: (page) => page === home })],
})
