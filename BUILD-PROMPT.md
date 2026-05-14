# Bambu Fix — Build Prompt

**Project:** Bambu Fix — PWA cheat sheet & diagnostic tool for Bambu Lab 3D printers
**Primary device:** Bambu Lab A1 Mini (also support A1, P1S, P1P, X1C as secondary)
**Owner:** Morty (hobbyist user, new-ish to 3D printing)
**Location:** `/Users/mortybot/.openclaw/roles/dev/bambu-fix`

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS 4
- shadcn/ui (only the components actually needed — Button, Card, Dialog, Input, Tabs)
- `vite-plugin-pwa` for offline-capable PWA
- `fuse.js` for fuzzy search
- `framer-motion` for tap-expand animations
- Deploy: Vercel (free tier), static SPA, no backend, no database
- Commit author email MUST be `mortybot50@gmail.com` (Vercel team seat block otherwise)

## Goal

Mobile-first cheat sheet that lets a hobbyist 3D printer user diagnose and fix common print quality issues in **≤3 taps**, fully offline-capable after first visit.

## Core features (v1 — ship this)

1. **Home screen:** grid of symptom cards with emoji icons:
   - 📏 Print lines visible
   - 🌳 Ugly support scars
   - 🕸️ Stringing / hairs
   - 📐 Warping / lifting corners
   - 👻 Ghosting / ringing
   - 📍 Zit / blob on side
   - 🧱 Surface ghosting (infill showing through)
   - ⬇️ Layer shifts
   - 🟫 First-layer issues
   - 🔄 Model orientation help
   - 👁️ Pre-print preview checklist
   - ⭐ Golden settings presets

2. **Symptom detail screen:**
   - "Quickest win" fix highlighted at top (amber accent card)
   - 2–4 alternative fixes below, each with:
     - Exact Bambu Studio path (e.g. "Quality tab → Wall loops")
     - Exact value (e.g. `3` or `0.12mm`)
     - One-sentence explanation
   - "Still broken? Try:" links to related symptoms at bottom

3. **Global search bar** (sticky top of home screen)
   - Fuzzy match on symptom name, fix title, fix detail
   - Tap result → straight to fix

4. **Symptom finder (diagnostic flow):**
   - "Where do you see the problem?"
     - Top surface / Side walls / Overhangs / Bottom / Corners / Bridges
   - Narrows to relevant symptoms → tap to view fix

5. **Filament reference cards:**
   - PLA / PETG / TPU / ABS / PLA-CF
   - Per filament: nozzle temp, bed temp, fan %, retraction, dry-or-not, fragility notes

6. **Golden settings preset cards:**
   - **Smooth** (decorative parts)
   - **Fast** (prototypes)
   - **Strong** (functional parts)
   - Each card lists exact Bambu Studio values ready to copy into a custom process profile

7. **PWA setup:**
   - Installable to iOS + Android home screen
   - Works offline after first visit (service worker + cached assets)
   - App icon (3D-printer themed, amber on black)
   - Splash screen
   - `manifest.json` configured properly

## Design tokens

- **Background:** `#0a0a0a` (zinc-950)
- **Card surface:** `#141414` (zinc-900)
- **Border:** `#222`
- **Primary accent:** `#f59e0b` (amber-500) — used sparingly for active states + quickest-win highlight
- **Text primary:** `#f5f5f5`
- **Text secondary:** `#a3a3a3`
- **Font:** Inter (system fallback)
- **Mobile-first:** designed for one-handed phone use, generous tap targets (≥44px), no hover states required
- **Dark mode only** (don't build light mode)

## Content quality rules (CRITICAL)

- Every fix references the exact Bambu Studio tab + setting name + value
- A1 Mini–specific values where they differ from larger machines (e.g. retraction length is shorter on direct-drive A1 Mini)
- No fluff, no marketing copy, no AI-hedging ("you might want to consider...")
- Short, concrete, imperative: "Drop layer height to 0.12mm in Quality tab."
- Use existing content from `index.html` in this directory as starting point — expand significantly with extra symptoms + filament cards + golden presets

## Phase 2 (DO NOT BUILD — scope only, document in README)

- Photo upload + visual defect matcher (client-side image classifier)
- AMS / multi-colour troubleshooting section
- Filament brand database (RatRig dryer profiles, Polymaker temps, etc.)
- User-saved "my favourite fixes" via localStorage
- Diagnostic photos for each symptom (need real photos — not in v1)

## Deliverables

1. ✅ Git repo committed locally + pushed to GitHub (`mortybot50/bambu-fix`, public)
2. ✅ Deployed to Vercel with a stable production URL
3. ✅ Lighthouse PWA score ≥90
4. ✅ Works offline after first visit (verified via DevTools → Application → Service Workers)
5. ✅ README with iOS + Android "Add to Home Screen" instructions
6. ✅ Symptom search works on mobile keyboards
7. ✅ Build clean (no TypeScript errors, no lint errors)

## Out of scope

- Backend / API / database
- User accounts / auth
- Telemetry, analytics, ads
- Bambu Studio API integration (there isn't one)
- Native iOS / Android apps (PWA covers it)

## Verification before declaring "done"

Run all of these and report results:

1. `npm run build` — exits 0
2. `npm run typecheck` (or `tsc --noEmit`) — exits 0
3. `curl -s -o /dev/null -w "%{http_code}" https://<vercel-url>` — returns 200
4. `curl -s https://<vercel-url> | grep -E "(Bambu|Fix)"` — finds brand strings in HTML
5. `curl -s https://<vercel-url>/manifest.webmanifest` — returns valid manifest JSON
6. Lighthouse audit (Chrome DevTools or `npx lighthouse <url>`) — PWA score ≥90
7. Open URL in Chrome incognito → DevTools → Application → Service Workers shows registered SW

## Final reply format (this will go back to Morty on WhatsApp)

When done, reply with:

- Production URL
- GitHub repo URL
- Lighthouse PWA score
- Number of symptoms covered
- "Add to home screen" 3-step instructions for iOS

## Time budget

~2–3 hours. If you hit a real blocker (Vercel auth issue, npm install fail), STOP and ask. Don't burn 6 hours on the wrong thing.
