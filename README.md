# Gautham Anil — Robotics Software Engineer · Portfolio

Source for **[gauthamcodes.github.io](https://gauthamcodes.github.io)** — a static portfolio built
as an engineer's field log: real robot systems, honest failures, defensible metrics. Mechanism →
firmware → ROS 2 → perception.

Built with **[Astro](https://astro.build) 7** (static HTML output, near-zero JavaScript). Plain CSS
with design tokens; self-hosted fonts; no UI framework. Every word of content ships in the built HTML
(view-source friendly, good for SEO and link previews).

The home page is the exception: it is a hand-written static page at [`public/index.html`](public/index.html), with its media under `public/media/v3/`, and Astro copies it into `dist/` as is. Edit the home page there; the content collections below feed the other pages.

## Quick start

```bash
npm install      # install dependencies
npm run dev      # dev server → http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

`npm run build` runs `scripts/assert-media.mjs` first — a gate that fails the build if a referenced
media file is missing or a video exceeds the size budget — then `astro build`.

## Editing content

Content lives in **Astro content collections** under [`src/content/`](src/content/) — Markdown with
typed frontmatter, validated by the schemas in [`src/content.config.ts`](src/content.config.ts). Copy
never lives in components, so text can be edited without touching layout.

| Collection | What it holds |
|---|---|
| `src/content/systems/` | Case studies — one `.md` per robot system (`full` or `compact` treatment) |
| `src/content/experience/` | Internships (ISRO–URSC, Hut Labs, Evolve) |
| `src/content/archive/` | Earlier builds, chronological |
| `src/content/notes/` | Curated LinkedIn write-ups as editorial cards |
| `src/content/code/` | Selected repositories, explained (real file trees) |
| `src/content/log/` | Engineering-log entries (`draft: true` until published) |
| `src/content/site.json` | Name, links (GitHub / LinkedIn / IEEE), email, résumé path, analytics |

- **Résumé:** drop the PDF at [`public/resume.pdf`](public/resume.pdf) — links already point there.
- **Media:** web-ready images/video live in `public/media/<project>/`. Raw originals are kept out of
  the repo (gitignored) and compressed into `public/media/` via `scripts/compress-media.sh`.
- **Theming:** design tokens (color, type, spacing) are CSS custom properties in
  [`src/styles/tokens.css`](src/styles/tokens.css) — change them there and the whole site follows.

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds
the site on Node 22 and publishes `dist/` to GitHub Pages (Settings → Pages → Source: **GitHub Actions**).
`astro.config.mjs` sets `site: "https://gauthamcodes.github.io"` (a user page — no base path).

## Tech

- Astro 7 · static output · `@astrojs/sitemap`
- Plain CSS + design tokens · self-hosted fonts (`@fontsource`)
- Motion is hand-rolled CSS + `IntersectionObserver`, and fully respects `prefers-reduced-motion`
