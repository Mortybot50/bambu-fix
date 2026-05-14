# Bambu Fix

Mobile-first PWA cheat sheet for Bambu Lab 3D printers (A1 Mini focus). Tap a symptom → see the fix in ≤3 taps. Works fully offline after first visit.

## Stack

Vite 6 · React 19 · TypeScript strict · Tailwind v4 · `vite-plugin-pwa` · `fuse.js` · `framer-motion` · React Router 7. Deployed as a static SPA on Vercel.

## Develop

```bash
npm install
npm run dev          # local dev server
npm run build        # tsc --noEmit + production bundle
npm run preview      # preview the built bundle
```

## Add to home screen

**iOS (Safari):**
1. Tap the share icon (square with arrow up).
2. Scroll and tap *Add to Home Screen*.
3. Tap *Add* (top right).

**Android (Chrome):**
1. Tap the ⋮ menu.
2. Tap *Add to Home screen* or *Install app*.
3. Confirm.

After install, the app opens fullscreen and works offline.

## Content

Symptom data lives in `src/data/symptoms.ts`. Each symptom has a quickest-win fix, 2–4 alternatives with exact Bambu Studio paths + values, and links to related symptoms. To add a symptom, append to `SYMPTOMS` — no other code changes needed.

## Phase 2 (not built)

- Photo upload + visual defect matcher (client-side classifier)
- AMS / multi-colour troubleshooting
- Filament brand database (Polymaker, eSun, etc.)
- "My favourite fixes" via localStorage
- Real diagnostic photos per symptom
