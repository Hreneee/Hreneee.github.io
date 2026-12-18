# Irene Huang Portfolio

A static portfolio built with Vite, React, and TypeScript and deployed to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Pushes to `main` are built and deployed through the GitHub Pages workflow in `.github/workflows/deploy.yml`.

## Professional portfolio

The compact town readiness embed is a snapshot of the dashboard's generated HTML from `Hreneee/town-readiness-dashboard` at `c88f826`. When refreshing it, retain the compact navigation style and initialization script at the end of the file. The project also links to the live deployment.

Open `http://127.0.0.1:5173/portfolio/` with the dev server running. Vite emits a static entry point for every professional route so GitHub Pages can serve direct visits and refreshes.

To add a case study, add its URL slug to `src/app/project-paths.ts` and its content to the ordered project list in `src/app/pages/ProfessionalProjects.tsx`. The gallery and previous/next links follow that order. Add any local imagery under `public/project-figures` and describe meaningful images with alt text.
