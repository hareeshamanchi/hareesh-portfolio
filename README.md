# Hareesh Amanchi — Portfolio

Personal portfolio built with **Vite**, **React 19**, and **Tailwind CSS**, prerendered to static HTML so content is readable without JavaScript.

Live site: https://hareeshamanchi.netlify.app

## What's Inside

- **Hero** — Name, role, 2027 availability, proof strip, resume download (`/resume.pdf`), GitHub, LinkedIn, and email.
- **Experience** — NITK Surathkal (online research intern) and Infosys Springboard Virtual Internship 6.0.
- **Projects** — Four concise problem / constraint / decision / result case studies: Vaidyasthana (featured), Tea Leaf Disease Detection, HeritageLens AI, and TruthGrid.
- **Skills** — Grouped technical stack without percentage bars.
- **Achievements** — Hackathon wins and recognition.
- **Certifications** — Rendered from `src/data/certificates.json`, ordered Oracle → Technical → Training → Other, with category filters and a "Show all" toggle.
- **Education** — B.Tech CSE (AI) at MITS (2023–2027) and Intermediate (MPC).
- **Contact** — Email, resume, GitHub, LinkedIn, and location (no phone number published on the site).

## Updating Content

All site copy lives in `src/data/`:

- `src/data/profile.js`
- `src/data/experience.js`
- `src/data/projects.js`
- `src/data/skills.js`
- `src/data/achievements.js`
- `src/data/education.js`
- `src/data/certificates.json`

When adding or removing a file in `public/certificates/`, update `src/data/certificates.json` to match. `npm run check:certs` runs automatically before every build and fails if any certificate file lacks a JSON entry or any JSON entry points to a missing file.

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run check:certs
npm run build
npm run preview
```

`npm run build` runs:
1. `check-certificates.mjs` — verifies `public/certificates/` ↔ `src/data/certificates.json`.
2. `vite build` — outputs client bundle to `dist/`.
3. `vite build --ssr src/entry-server.jsx --outDir dist-server` — builds SSR bundle.
4. `scripts/prerender.mjs` — injects prerendered HTML into `dist/index.html` and removes `dist-server/`.

## Deployment (Netlify)

Configured via `netlify.toml`:
- Build command: `npm run build`
- Publish directory: `dist`
