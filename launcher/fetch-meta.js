#!/usr/bin/env node
// fetch-meta.js — fill / validate model metadata from Sketchfab oEmbed
//
// Two modes:
//
//   node fetch-meta.js
//       Fill in missing title/author/thumbnail for any entry that lacks them,
//       then rewrite links.js. Entries already complete are left untouched.
//
//   node fetch-meta.js --check
//       Validate EVERY model URL against Sketchfab oEmbed. Writes nothing.
//       Flags models that are gone/private (dead links) or whose title on
//       Sketchfab no longer matches the cached one (renamed). Exit code 1 if
//       any dead links are found — handy for CI.
//
// To add a new model:
//   1. Add a bare entry to MODELS in links.js:
//        { url: "https://sketchfab.com/3d-models/...", category: "Architecture & Heritage" }
//   2. Run `node fetch-meta.js` — title/author/thumbnail are filled in for you.
//
// Requires Node 18+ (uses the built-in global fetch, which follows redirects).

const fs   = require("fs");
const path = require("path");

const LINKS_PATH = path.join(__dirname, "links.js");
const CHECK = process.argv.includes("--check");

// ── load links.js (single source of truth for MODELS + CATEGORY_ORDER) ──────
const src = fs.readFileSync(LINKS_PATH, "utf8");
let MODELS, CATEGORY_ORDER;
try {
  ({ MODELS, CATEGORY_ORDER } = Function(
    '"use strict";' + src + "\nreturn { MODELS, CATEGORY_ORDER };"
  )());
} catch (e) {
  console.error("Could not evaluate links.js: " + e.message);
  process.exit(1);
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ── fetch helper (global fetch follows 3xx redirects automatically) ─────────
async function oembed(url) {
  const endpoint = `https://sketchfab.com/oembed?url=${encodeURIComponent(url)}&format=json`;
  const res = await fetch(endpoint, { headers: { "User-Agent": "sketchfab-launcher/1.0" } });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// ── serialise back to links.js ──────────────────────────────────────────────
function serialise(models) {
  const groups = {};
  CATEGORY_ORDER.forEach(c => (groups[c] = []));
  models.forEach(m => {
    const c = m.category || "Other";
    (groups[c] || (groups[c] = [])).push(m);
  });

  let entries = "";
  for (const [cat, list] of Object.entries(groups)) {
    if (!list.length) continue;
    entries += `\n  // ── ${cat} ${"─".repeat(Math.max(0, 58 - cat.length))}\n`;
    for (const m of list) {
      entries += `  {\n`;
      entries += `    url: ${JSON.stringify(m.url)},\n`;
      entries += `    category: ${JSON.stringify(m.category || cat)},\n`;
      entries += `    title: ${JSON.stringify(m.title || "")},\n`;
      entries += `    author: ${JSON.stringify(m.author || "")},\n`;
      entries += `    thumbnail: ${JSON.stringify(m.thumbnail || "")},\n`;
      entries += `  },\n`;
    }
  }

  const cats = CATEGORY_ORDER.map(c => `  ${JSON.stringify(c)},`).join("\n");

  return `// ─────────────────────────────────────────────────────────────────────────────
// SKETCHFAB LAUNCHER — model list
//
// To add a model:
//   1. Add a bare entry: { url: "https://sketchfab.com/3d-models/...", category: "..." }
//   2. Run \`node fetch-meta.js\` — title/author/thumbnail are filled in automatically.
//   Validate existing links any time with \`node fetch-meta.js --check\`.
//
// CATEGORY_ORDER below is the single source of truth for categories — it drives
// both this file's grouping and the section order in index.html. Add a category
// here (and use its exact string in an entry's \`category\`) to create a new section.
// ─────────────────────────────────────────────────────────────────────────────

const CATEGORY_ORDER = [
${cats}
];

const MODELS = [${entries}];
`;
}

// ── main ────────────────────────────────────────────────────────────────────
(async () => {
  if (CHECK) {
    console.log(`Validating ${MODELS.length} model URLs against Sketchfab oEmbed…\n`);
    const dead = [];
    const renamed = [];
    let ok = 0;
    for (const m of MODELS) {
      try {
        const d = await oembed(m.url);
        if (m.title && d.title && d.title.trim() !== m.title.trim()) {
          renamed.push({ m, remote: d.title });
          process.stdout.write("~");
        } else {
          ok++;
          process.stdout.write(".");
        }
      } catch (e) {
        dead.push({ m, reason: e.status ? `HTTP ${e.status}` : e.message });
        process.stdout.write("x");
      }
      await sleep(150);
    }
    console.log(`\n\n  ${ok} OK`);

    if (renamed.length) {
      console.log(`\n  RENAMED (${renamed.length}) — title on Sketchfab differs from cached:`);
      renamed.forEach(({ m, remote }) =>
        console.log(`    "${m.title}"  →  "${remote}"\n      ${m.url}`));
    }
    if (dead.length) {
      console.log(`\n  DEAD / PRIVATE (${dead.length}) — no longer reachable via oEmbed:`);
      dead.forEach(({ m, reason }) =>
        console.log(`    [${reason}] ${m.title || "(untitled)"}\n      ${m.url}`));
    }
    if (!renamed.length && !dead.length) console.log("\n  All links valid. ✓");

    process.exit(dead.length ? 1 : 0);
  }

  // ── default: fill missing metadata ─────────────────────────────────────────
  console.log(`Processing ${MODELS.length} entries…\n`);
  let fetched = 0;
  const filled = [];
  for (const m of MODELS) {
    if (m.title && m.thumbnail) {
      filled.push(m);
      continue;
    }
    try {
      const d = await oembed(m.url);
      filled.push({
        ...m,
        title:     m.title     || d.title        || m.url,
        author:    m.author    || d.author_name  || "",
        thumbnail: m.thumbnail || d.thumbnail_url || "",
      });
      fetched++;
      console.log(`  [FILLED] ${d.title || "(no title)"}`);
    } catch (e) {
      console.warn(`  [WARN]   ${m.url} — ${e.message}`);
      filled.push(m);
    }
    await sleep(150);
  }

  fs.writeFileSync(LINKS_PATH, serialise(filled), "utf8");
  console.log(`\nlinks.js updated (${fetched} newly fetched, ${filled.length} total).`);
})();
