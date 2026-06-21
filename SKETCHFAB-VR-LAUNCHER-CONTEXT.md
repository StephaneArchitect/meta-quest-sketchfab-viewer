# Sketchfab VR Launcher — Project Spec for Claude Code

## Goal

A personal, static "launcher" web page that lists Stéphane's saved Sketchfab model links as a grid of clickable cards. Tapping a card on the Meta Quest Browser navigates straight to that model's Sketchfab page, so he can jump into VR with one tap instead of searching/scrolling through Sketchfab's own site.

## Context

- Used primarily on the **Meta Quest Browser, in desktop mode** (this is required for Sketchfab's "View in VR" button to be available). Secondary use: any normal desktop browser.
- Stéphane already does VR/architectural-viz work for the Casa Esterillos project and a Jeep Patriot model, with his own Unity Quest viewer pipeline for full walkthroughs. This launcher is *not* that — it's a much lighter tool, purely for quickly entering Sketchfab's own browser-based VR viewer on individual saved models.
- He does **not** want an inline embedded viewer. The launcher's only job is to get him to the right Sketchfab page fast — from there he taps Sketchfab's own goggles icon ("View in VR") himself.

## Decided

- **Navigation behavior (Option A, confirmed):** clicking/tapping a card navigates the current tab directly to that model's normal Sketchfab page (`https://sketchfab.com/models/...`), exactly as saved. No inline/embedded viewer on the launcher page itself.
- No login, no backend, no database. Fully static — host-anywhere.
- No build tooling. Plain HTML/CSS/vanilla JS, as few files as practical, so it stays trivial to hand-edit and re-host.

## Functional requirements

1. Single static page displaying a responsive grid of cards, one per saved model.
2. Each card shows: thumbnail image, title, and ideally author name.
3. Tapping a card opens that model's Sketchfab page in the **same tab**.
4. Thumbnail + title should be fetched automatically via Sketchfab's oEmbed endpoint:
   `https://sketchfab.com/oembed?url={encoded_model_url}&format=json`
   — no manual thumbnail entry needed.
5. **Fallback required:** if the oEmbed fetch fails (CORS, network, deleted/private model), show a generic placeholder card with the raw URL as the title rather than breaking the layout.
6. Data source = a single, easy-to-edit list near the top of the code (e.g. a JS array of URLs, or a small `links.js`/`links.json`). Adding a new saved model should mean adding one line, nothing else.

## Non-functional / VR-specific requirements

- Dark theme, to match the Quest browser's own dark chrome and reduce eye strain.
- Large, well-spaced tap targets — this will sometimes be tapped with a controller pointer at a distance, not just touch/mouse.
- Responsive grid (works on Quest browser window, desktop, and mobile).
- The launcher page itself has no special hosting requirements — the actual VR entry point (Sketchfab's WebXR button) lives on sketchfab.com once the user lands there, not on this page. Any static host works.

## Data model

Minimal entry — only the URL is required, everything else is fetched live:

```js
{ url: "https://sketchfab.com/models/<id>/embed" }
```

(Plain model page URLs, not just `/embed`, should also be accepted — confirm during build which URL format Stéphane has actually saved, and normalize/validate as needed.)

## UI / layout

- CSS grid of cards, auto-fill, e.g. `minmax(240px, 1fr)`.
- Card: 16:9 thumbnail (from oEmbed `thumbnail_url`) + title below + optional author/tag line.
- **Nice-to-have for v1 if time allows, not required:** a simple client-side text filter/search box that matches against title.
- **Explicitly out of scope for v1:** manual categories/tags, editing the list through a UI, Sketchfab login or private-model access (assume all saved links are public or unlisted-with-link).

## Technical notes / things to verify during build

- Confirm Sketchfab's oEmbed endpoint actually supports CORS for client-side `fetch()` calls from an arbitrary domain. If it doesn't, the fallback plan is to fetch metadata once (e.g. via a small script run locally) and cache title/thumbnail into the data file instead of fetching live on every page load.
- Sketchfab's own "View in VR" button only appears on a model's page if the model owner enabled VR for that model (a toggle in Sketchfab's 3D Settings / VR editor). That's outside this launcher's control — just something to be aware of if a saved link doesn't show the goggles icon once navigated to.
- Test target: Meta Quest Browser in desktop mode. Desktop Chrome/Firefox as secondary test target.

## Open questions to resolve with Stéphane before/at start of build

1. **The actual list of saved Sketchfab URLs** — paste them in, or point Claude Code at a file where they're stored.
2. **Hosting choice** — no preference stated yet; GitHub Pages is the simplest free option if he doesn't already have somewhere in mind.
3. Flat list okay for v1, or does he want grouping/categories (e.g. "Casa Esterillos", "Jeep", "Reference") from the start?

## Explicitly NOT in scope for this version

- Inline/embedded Sketchfab viewer (Option B was considered and rejected).
- Any backend, login, or private model access.
- A UI for adding/removing links — that's done by hand-editing the source for now.
