# Feynx Portfolio

Portfolio website for **Htet Wai Aung** — Junior DevOps Engineer.

🌐 Live: https://feynx.cloud

## Tech

React + Vite + Tailwind CSS. Content lives in `src/data/portfolio.js`;
colors/fonts are defined in `src/index.css`.

## Run locally

```bash
npm install
npm run dev     # local preview
npm run build   # production build -> dist/
npm run preview # preview the production build
```

## Deployment

Pushing to `master` triggers the GitHub Actions workflow in
`.github/workflows/deploy.yml`, which builds the site and deploys it to
GitHub Pages (custom domain `feynx.cloud`, see `public/CNAME`).
