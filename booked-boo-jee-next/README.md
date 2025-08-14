# Booked & BOO‑Jee — Next.js + Tailwind Site

## Stack
- Next.js 14 (static export for easy hosting)
- TailwindCSS (styling)
- Accessible, responsive components

## Local Dev
1) Install Node.js (LTS).
2) In this folder, run:
   npm install
   npm run dev
3) Open http://localhost:3000

## Build & Deploy
- Static export: `npm run build` creates an `out/` folder.
- **Vercel (recommended):**
  - Push this folder to a new GitHub repo.
  - Go to vercel.com → New Project → Import from GitHub.
  - Deploy. Add custom domain in Project Settings.
- **Netlify (also great):**
  - New site from Git → pick your repo.
  - Build command: `npm run build`
  - Publish directory: `out`

## Replace Assets
- /public/assets/logo.png — your logo
- /public/assets/hero.png — hero artwork (ghost/trailer)
- /public/assets/cover.jpg — Book of the Month cover
- /public/assets/ig*.jpg — IG placeholders

## Newsletter Signup (real provider)
Replace the fake `onSubmit` in `src/pages/index.tsx` with your Mailchimp/ConvertKit embed or action URL.

## Colors & Fonts
- Colors defined in CSS variables (globals.css). Fonts loaded in _app.tsx.
