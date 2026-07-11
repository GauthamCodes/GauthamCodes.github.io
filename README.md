# Gautham Anil — Robotics Software Engineer · Portfolio

A dark, technical single-page portfolio built with **React + Vite + Tailwind CSS v4**.
Blueprint-grid backdrop, a terminal hero that types out a fake ROS 2 launch sequence,
glowing project cards with real hardware photos and demo video, scroll-reveal motion,
and a fully responsive layout — no heavy animation dependencies.

**Live sections:** Hero → About → Skills → Featured Projects → Experience → IEEE Publication → Contact

## Quick start

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Editing content

**Everything lives in one file:** [`src/data/content.js`](src/data/content.js) — profile,
tagline, bio, skills, projects, timeline, publication, socials. The layout, animations,
and styling update automatically.

- **Résumé button:** drop your PDF at `public/resume.pdf` — the buttons already point there.
- **Project media:** images/video live in `public/media/<project>/`; each project's `media`
  array in `content.js` controls the gallery tabs on its card.
- **Recolor the site:** change `--color-accent` / `--accent` at the top of
  [`src/index.css`](src/index.css) — the whole site (grid, glows, buttons) follows.
- **Terminal boot lines:** edit the `bootSequence` array in `content.js`.

## Deploy to GitHub Pages (automatic)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. Push this project to a GitHub repo's `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Site goes live at `https://<username>.github.io/<repo>/`.

> `vite.config.js` uses `base: './'`, so the build works from a project page (`/Portfolio/`)
> or a user page (`<username>.github.io`) with no config change.

## Tech

- React 18 + Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Zero animation libraries — motion is hand-rolled CSS + `IntersectionObserver`
- Respects `prefers-reduced-motion`
