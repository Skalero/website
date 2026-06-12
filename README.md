# Skalero v2

Marketing-Site für Handwerksbetriebe — Vite + React + TS + Tailwind + GSAP + Framer Motion + hls.js, mit Admin-Panel + Vercel-Blob-Upload.

## Quickstart

```bash
npm install
npm run dev
```

- Marketing: http://localhost:5173
- Admin: http://localhost:5173/admin (Passwort in `.env.local`)
- API: http://localhost:3030 (Vite-Proxy auf `/api/*`)

## Scripts

- `npm run dev` — Vite + Dev-API (Express auf :3030) parallel
- `npm run dev:vite` — nur Vite (kein Backend, kein Admin)
- `npm run dev:api` — nur Express
- `npm run build` — Production-Build (Vite → `dist/`)
- `npm run preview` — gebauten Build lokal preview

## Struktur

```
src/                 # Frontend (React, Tailwind, Komponenten)
api/                 # Serverless-Funktionen für Vercel (login/logout/content/upload/me)
api/_lib/            # Shared Helpers (Auth, Store, Upload) — von Dev + Prod genutzt
server/dev.ts        # Express-Dev-Server, mountet dieselben Helpers wie /api
public/              # Statische Assets (Logo, /uploads in Dev)
.env.local           # ADMIN_PASSWORD, ADMIN_SECRET, BLOB_READ_WRITE_TOKEN
```

## Deploy auf Vercel

1. Repo zu Vercel pushen, Projekt importieren
2. Environment Variables setzen:
   - `ADMIN_PASSWORD`
   - `ADMIN_SECRET` (32-byte hex, z.B. `openssl rand -hex 32`)
   - `BLOB_READ_WRITE_TOKEN` (Storage → Blob → Create Store → Token kopieren)
3. Deploy. Vercel erkennt `/api/*.ts` automatisch als Serverless Functions.

Inhalts-Persistenz auf Vercel: schreibt nach `/tmp` (flüchtig, geht beim nächsten Deploy verloren). Lösung: im Admin auf „JSON exportieren" klicken, runtergeladene JSON committen.

Bilder: gehen via `@vercel/blob` in den Blob-Store (persistent, weltweites CDN).

## Tech-Stack

- React 18 + TypeScript + Vite 5
- Tailwind 3 + tailwindcss-animate
- Framer Motion (Section-Animationen, Drag-Slideshow, Accordion)
- GSAP (Hero-Intro, Footer-Marquee)
- hls.js (Video-Backgrounds)
- react-calendly (Popup-Modal)
- @tabler/icons-react
- react-dropzone (Image-Upload)
- @vercel/blob (Bild-Storage in Prod)
- Express + multer (Dev-API)
- busboy (Prod-Multipart-Parser)
