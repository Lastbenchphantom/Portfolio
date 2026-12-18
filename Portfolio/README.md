# Portfolio

Personal portfolio of MD Zakaria — https://zakariawebdev.vercel.app

Built with React 19, Vite, React Router and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint
- `npm run preview` — preview the production build

## Editing content

All text, skills and projects live in `src/data/content.js`. Project screenshots go in `public/projects/`.

## Deploying

Deployed on Vercel. `vercel.json` rewrites all routes to `index.html` so direct links to `/projects/<slug>` work. If the repo root is the parent folder, set the Vercel **Root Directory** to the folder containing this `package.json`.
