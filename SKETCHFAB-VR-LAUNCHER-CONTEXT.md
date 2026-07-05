# Sketchfab VR Launcher — Project Doc

A personal, static "launcher" web page that lists saved Sketchfab model links as a
grid of clickable cards. Tapping a card on the Meta Quest Browser navigates straight
to that model's Sketchfab page, so you can jump into VR with one tap instead of
searching/scrolling through Sketchfab's own site.

**Status: built and deployed.** Live on GitHub Pages
(`StephaneArchitect/meta-quest-sketchfab-viewer`). 34 models across 6 categories.
Installable as a PWA on the Quest home screen.

---

## How it works

- Used primarily on the **Meta Quest Browser, in desktop mode** (required for
  Sketchfab's "View in VR" button to be available). Secondary use: any desktop/mobile browser.
- Clicking a card navigates the **current tab** directly to that model's normal
  Sketchfab page (`https://sketchfab.com/3d-models/...`). No inline/embedded viewer —
  from the Sketchfab page you tap Sketchfab's own goggles icon ("View in VR") yourself.
- Fully static: no login, no backend, no build step. Plain HTML/CSS/vanilla JS.
- Model metadata (title, author, thumbnail) is **pre-baked into `links.js`**, not
  fetched live — Sketchfab's oEmbed endpoint has no CORS, so live browser fetches fail.
  A small Node script fills the metadata in at authoring time instead.

## File structure

```
Meta Quest Sketchfab Viewer/
├── index.html                     ← root redirect into launcher/
├── Sketchfab links                ← inbox / triage log (NOT rendered; see below)
├── SKETCHFAB-VR-LAUNCHER-CONTEXT.md
└── launcher/
    ├── index.html                 ← the actual launcher page (HTML/CSS/JS)
    ├── links.js                   ← SOURCE OF TRUTH: CATEGORY_ORDER + MODELS array
    ├── fetch-meta.js              ← Node tool: fill metadata / validate links
    ├── manifest.json              ← PWA manifest
    ├── icons/                     ← app icons (VR-headset glyph)
    │   ├── icon.svg / icon-{192,512}.png          (purpose: any)
    │   ├── icon-maskable.svg / icon-maskable-{192,512}.png  (purpose: maskable)
    │   ├── apple-touch-icon.png (180) / favicon-32.png
    └── .claude/launch.json        ← local preview server (python http.server :7430)
```

## Categories

`CATEGORY_ORDER` in `launcher/links.js` is the **single source of truth** for
categories — it drives both the grouping in `links.js` and the section order on the
page (`index.html` reads it as a global). Current sections, in order:

1. Architecture & Heritage
2. Nature & Landscape
3. Vehicles & Mechanical
4. Spaces & Environments
5. Science
6. Figures & People

To add a new section: add the string to `CATEGORY_ORDER` and use it as an entry's `category`.

## Adding / maintaining models

**Add a model:**
1. Paste the URL into the "TO TRIAGE" block of the `Sketchfab links` file (optional inbox step).
2. Add a bare entry to `MODELS` in `launcher/links.js`:
   ```js
   { url: "https://sketchfab.com/3d-models/...", category: "Architecture & Heritage" },
   ```
3. From `launcher/` run `node fetch-meta.js` — title, author and thumbnail are filled
   in automatically from Sketchfab's oEmbed API, and `links.js` is rewritten.

**Validate links:** `node fetch-meta.js --check` re-checks **every** model URL against
oEmbed (writes nothing). It flags dead/private models and ones renamed on Sketchfab,
and exits non-zero if any are dead — useful before a deploy.

**The `Sketchfab links` file** is an inbox/triage log, not part of the site. It holds:
a "TO TRIAGE" area for new pastes, a "PARKED" list (undecided, not yet added), and a
reference of what's already live. `links.js` — not this file — is authoritative for
what the launcher shows.

## PWA (installable on Quest home screen)

`manifest.json` + the head tags in `launcher/index.html` make the launcher installable.
- `display: standalone`, dark `theme_color`/`background_color` (#0f0f11).
- Icons: a teal VR-headset glyph, with full-bleed **maskable** variants so the Quest's
  rounded mask crops cleanly.
- **No service worker** (intentionally light; the launcher's job is to navigate out to
  sketchfab.com, so offline shell-caching adds little). Chromium — which the Quest
  Browser uses — no longer requires a service worker to offer install.
- Install: open the deployed **HTTPS** URL in the Quest Browser → menu → **Install**.
  The install prompt needs the live URL, not a local file.

## Deploy

The project folder is a git repo tracking `origin/main`. Local edits are committed
locally; **`git push` from the project folder deploys** to GitHub Pages. Keep local and
deployed in sync by pushing after each round of edits (they silently diverged once before
this repo link existed).

## UI / VR ergonomics

- Dark theme to match the Quest browser chrome and reduce eye strain.
- CSS grid, `minmax(240px, 1fr)`; large, well-spaced tap targets for controller-pointer use.
- 16:9 thumbnail + title + author + "Open in Sketchfab →" hint per card.
- Client-side text filter (search box) matches against title. Broken thumbnails fall back
  to a placeholder SVG; missing metadata falls back to the raw URL — layout never breaks.

## Explicitly out of scope

- Inline/embedded Sketchfab viewer (rejected — Option B).
- Any backend, login, or private-model access (all saved links assumed public/unlisted).
- A UI for adding/removing links (done by hand-editing `links.js` + `fetch-meta.js`).

## Notes / gotchas

- Sketchfab's "View in VR" button only appears on a model's page if the model owner
  enabled VR for it (their 3D Settings). Outside this launcher's control.
- oEmbed has no CORS → metadata must be baked in via `fetch-meta.js`, never fetched
  live from the page.
- `fetch-meta.js` needs Node 18+ (uses the built-in global `fetch`).

## Possible future enhancements (not done)

- Category filter chips (tap instead of typing on the Quest keyboard).
- Favorites + "recently opened" via `localStorage`.
- Pull in any of the 5 PARKED links from the `Sketchfab links` file.
- A GitHub Action to run `fetch-meta.js` on push (add a bare URL from mobile, let CI fill it).
