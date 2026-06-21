#!/usr/bin/env node
// fetch-meta.js — refresh title/thumbnail/author from Sketchfab oEmbed
//
// Usage (run once from the launcher/ folder):
//   node fetch-meta.js
//
// What it does:
//   - Reads every entry in links.js
//   - For entries missing title OR thumbnail, calls the Sketchfab oEmbed API
//   - Overwrites links.js with the filled-in data
//
// To add a new model:
//   1. Add a bare entry to MODELS in links.js:
//        { url: "https://sketchfab.com/3d-models/...", category: "Architecture & Heritage" }
//   2. Run `node fetch-meta.js`
//   Done — title, author, thumbnail are filled in automatically.

const fs   = require("fs");
const path = require("path");
const https = require("https");

const LINKS_PATH = path.join(__dirname, "links.js");

// ── read current links.js ──────────────────────────────────────────────────
const src = fs.readFileSync(LINKS_PATH, "utf8");
// Extract the array literal between "const MODELS = [" and the final "];"
const match = src.match(/const MODELS\s*=\s*(\[[\s\S]*?\]);/);
if (!match) { console.error("Could not parse MODELS array in links.js"); process.exit(1); }
// Safe eval inside a sandboxed function (no external deps)
const models = Function('"use strict"; return ' + match[1])();

// ── fetch helpers ──────────────────────────────────────────────────────────
function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "sketchfab-launcher/1.0" } }, res => {
      let data = "";
      res.on("data", c => data += c);
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(new Error("JSON parse error: " + data.slice(0, 120))); }
      });
    }).on("error", reject);
  });
}

async function fillMeta(model) {
  if (model.title && model.thumbnail) return model; // already complete
  const oembed = `https://sketchfab.com/oembed?url=${encodeURIComponent(model.url)}&format=json`;
  try {
    const d = await fetchJSON(oembed);
    return {
      ...model,
      title:     model.title     || d.title       || model.url,
      author:    model.author    || d.author_name  || "",
      thumbnail: model.thumbnail || d.thumbnail_url || "",
    };
  } catch (e) {
    console.warn(`  [WARN] Failed to fetch metadata for ${model.url}: ${e.message}`);
    return model;
  }
}

// ── serialise back to JS ───────────────────────────────────────────────────
function serialise(models) {
  const CATEGORY_ORDER = [
    "Architecture & Heritage",
    "Nature & Landscape",
    "Vehicles & Mechanical",
    "Spaces & Environments",
    "Science",
  ];

  // group preserving order
  const groups = {};
  CATEGORY_ORDER.forEach(c => groups[c] = []);
  models.forEach(m => {
    const c = m.category || "Other";
    if (!groups[c]) groups[c] = [];
    groups[c].push(m);
  });

  let entries = "";
  for (const [cat, list] of Object.entries(groups)) {
    if (!list.length) continue;
    entries += `\n  // ── ${cat} ${"─".repeat(Math.max(0, 60 - cat.length))}\n`;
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

  return `// ─────────────────────────────────────────────────────────────────────────────
// SKETCHFAB LAUNCHER — model list
//
// To add a model:
//   1. Add a bare entry: { url: "https://sketchfab.com/3d-models/...", category: "..." }
//   2. Run \`node fetch-meta.js\` — title/author/thumbnail are filled in automatically.
//
// category values (case-sensitive):
//   "Architecture & Heritage"
//   "Nature & Landscape"
//   "Vehicles & Mechanical"
//   "Spaces & Environments"
//   "Science"
// ─────────────────────────────────────────────────────────────────────────────

const MODELS = [${entries}];
`;
}

// ── main ───────────────────────────────────────────────────────────────────
(async () => {
  console.log(`Processing ${models.length} entries…`);
  const filled = await Promise.all(models.map(async m => {
    if (m.title && m.thumbnail) {
      console.log(`  [OK]   ${m.title}`);
      return m;
    }
    console.log(`  [FETCH] ${m.url}`);
    const result = await fillMeta(m);
    console.log(`  [DONE]  ${result.title || "(no title)"}`);
    return result;
  }));

  fs.writeFileSync(LINKS_PATH, serialise(filled), "utf8");
  console.log("\nlinks.js updated.");
})();
