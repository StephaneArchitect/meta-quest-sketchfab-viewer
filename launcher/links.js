// ─────────────────────────────────────────────────────────────────────────────
// SKETCHFAB LAUNCHER — model list
//
// To add a model:
//   1. Run `node fetch-meta.js` from this folder (needs Node.js).
//      It will re-fetch all entries that are missing title/thumbnail,
//      so you can also just add a bare { url, category } entry and let
//      fetch-meta.js fill in the rest.
//   2. OR paste title + thumbnail_url manually (no Node needed).
//
// category values (case-sensitive):
//   "Architecture & Heritage"
//   "Nature & Landscape"
//   "Vehicles & Mechanical"
//   "Spaces & Environments"
//   "Science"
// ─────────────────────────────────────────────────────────────────────────────

const MODELS = [
  // ── Architecture & Heritage ─────────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/abbaye-des-vaux-de-cernay-ec9430e8167e4a41b0ea7fb4570bed1c",
    category: "Architecture & Heritage",
    title: "Abbaye des Vaux de Cernay",
    author: "Gerpho 3D",
    thumbnail: "https://media.sketchfab.com/models/ec9430e8167e4a41b0ea7fb4570bed1c/thumbnails/41f0a03909b44e49944c63e5ef231678/49cdd017aec94f0aac2aff80d45aeed8.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/mont-saint-michel-1km-above-24189ce5f6b6491dbdc2490cce84cfa8",
    category: "Architecture & Heritage",
    title: "Mont Saint Michel, 1km above",
    author: "Gerpho 3D",
    thumbnail: "https://media.sketchfab.com/models/24189ce5f6b6491dbdc2490cce84cfa8/thumbnails/c9e06f976b95417ba61b2350bbe92a6c/64d04bdbb9b744b1b5e1adc8b3a70dd5.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/medieval-chateau-and-village-fdf8b66292204b8aa5b4fbfbeb2a636b",
    category: "Architecture & Heritage",
    title: "Medieval chateau and village",
    author: "Gerpho 3D",
    thumbnail: "https://media.sketchfab.com/models/fdf8b66292204b8aa5b4fbfbeb2a636b/thumbnails/ee07911249fa486592d69214583a02e8/3d43b486866c418eb33e429fd723a712.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/chenonceau-with-historical-guided-tour-bab90b3131d74b699a428d0804d6e9c6",
    category: "Architecture & Heritage",
    title: "Chenonceau with historical guided tour",
    author: "Gerpho 3D",
    thumbnail: "https://media.sketchfab.com/models/bab90b3131d74b699a428d0804d6e9c6/thumbnails/abd15d93c79b4a4bb3533b853c3f7f3a/a0c970426c214b14965c632c461d07f2.jpeg",
  },

  // ── Nature & Landscape ───────────────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/costa-rica-map-1400000-scale-650788479eac48f9a754df86b33aa78e",
    category: "Nature & Landscape",
    title: "Costa Rica Map (1:400,000 Scale)",
    author: "smartmAPPS",
    thumbnail: "https://media.sketchfab.com/models/650788479eac48f9a754df86b33aa78e/thumbnails/82e1d755e35d460b9378b070d9f81a6f/15a8a01507bd4741b56b3b8fd7a81471.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/free-dirt-road-through-forest-c4676cdf7715484382400ff63faffd45",
    category: "Nature & Landscape",
    title: "[FREE] Dirt Road Through Forest",
    author: "99.Miles",
    thumbnail: "https://media.sketchfab.com/models/c4676cdf7715484382400ff63faffd45/thumbnails/9d979aae95bd45beb2fa0a484822d274/3302ea30b64c4e1ab5e738d10f9afad4.jpeg",
  },

  // ── Vehicles & Mechanical ────────────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/porsche-911-sc-engine-with-915-gearbox-5454444654c84c87bf84d1d9b1fc24eb",
    category: "Vehicles & Mechanical",
    title: "Porsche 911 SC Engine with 915 Gearbox",
    author: "PROKOP",
    thumbnail: "https://media.sketchfab.com/models/5454444654c84c87bf84d1d9b1fc24eb/thumbnails/926b00269d9b42b29c05a89d84e23666/121034196bfb442ba9d851cea06def6a.jpeg",
  },

  // ── Spaces & Environments ────────────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/meta-island-vr-meeting-disco-baked-a7b5795d254e4ab1b0318ae0a3974916",
    category: "Spaces & Environments",
    title: "Meta Island: VR Meeting & Disco | Baked",
    author: "Spazio Silvestre",
    thumbnail: "https://media.sketchfab.com/models/a7b5795d254e4ab1b0318ae0a3974916/thumbnails/189ade5b610c492cb33f1982a01e326b/94ddbdc2d540477597c06d57d196f00d.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/cruise-ship-1f04b59633a446f7be6eaf240896af06",
    category: "Spaces & Environments",
    title: "Cruise Ship",
    author: "Virtualgeo s.r.l.",
    thumbnail: "https://media.sketchfab.com/models/1f04b59633a446f7be6eaf240896af06/thumbnails/2f40ed866e804dd297f739c85e5b2040/720x405.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/interior-7-ca0a4761ac514ed3a7d4a21d23e935eb",
    category: "Spaces & Environments",
    title: "interior (7)",
    author: "dasy444",
    thumbnail: "https://media.sketchfab.com/models/ca0a4761ac514ed3a7d4a21d23e935eb/thumbnails/7c9fda1e83d341dfaab3777b1f84eea4/77a3e72f149d4fe78cb623497a582707.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/warehouse-free-low-poly-for-games-32eeb06ebf8a45db85ea5f98b26f33de",
    category: "Spaces & Environments",
    title: "warehouse FREE LOW-POLY FOR GAMES",
    author: "dasy444",
    thumbnail: "https://media.sketchfab.com/models/32eeb06ebf8a45db85ea5f98b26f33de/thumbnails/29da284c1d074bfda46693ff92d2e7ac/95aa78fd6a394eafa7470a99ed1ed57e.jpeg",
  },

  // ── Science ──────────────────────────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/male-reproductive-system-b77f14ee1cf743ffbac365b045598c48",
    category: "Science",
    title: "Male reproductive system",
    author: "Ebers",
    thumbnail: "https://media.sketchfab.com/models/b77f14ee1cf743ffbac365b045598c48/thumbnails/fb8b17fa94994584ac6307a6c391b7ec/2ed9e7981cd54d619d31443bcffb6793.jpeg",
  },
];
