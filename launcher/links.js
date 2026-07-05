// ─────────────────────────────────────────────────────────────────────────────
// SKETCHFAB LAUNCHER — model list
//
// To add a model:
//   1. Add a bare entry: { url: "https://sketchfab.com/3d-models/...", category: "..." }
//   2. Run `node fetch-meta.js` — title/author/thumbnail are filled in automatically.
//   Validate existing links any time with `node fetch-meta.js --check`.
//
// CATEGORY_ORDER below is the single source of truth for categories — it drives
// both this file's grouping and the section order in index.html. Add a category
// here (and use its exact string in an entry's `category`) to create a new section.
// ─────────────────────────────────────────────────────────────────────────────

const CATEGORY_ORDER = [
  "Architecture & Heritage",
  "Nature & Landscape",
  "Vehicles & Mechanical",
  "Spaces & Environments",
  "Science",
  "Figures & People",
];

const MODELS = [
  // ── Architecture & Heritage ───────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/marlborough-ddeee78ca71d4ade8e4b33c76324094f",
    category: "Architecture & Heritage",
    title: "MARLBOROUGH",
    author: "Stéphane Agullo",
    thumbnail: "https://media.sketchfab.com/models/ddeee78ca71d4ade8e4b33c76324094f/thumbnails/5093909090a4495ebcd768ad6f305412/129b3f6b753c43fa9e47bc59020740b2.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/versailles-marlborough-4c48b4e742d54444abb54441f56bb00d",
    category: "Architecture & Heritage",
    title: "VERSAILLES | MARLBOROUGH",
    author: "Stéphane Agullo",
    thumbnail: "https://media.sketchfab.com/models/4c48b4e742d54444abb54441f56bb00d/thumbnails/183ac969b9f74ddeb6c5f23196bd29e6/726b3a8ff15c4d62804d49336d5f199c.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/streets-of-montmartre-c2b4c9e4d8504bf5a3a695abc80eb426",
    category: "Architecture & Heritage",
    title: "Streets of Montmartre",
    author: "Bryan van der Linden",
    thumbnail: "https://media.sketchfab.com/models/c2b4c9e4d8504bf5a3a695abc80eb426/thumbnails/0c700c4e6c8649d78dc6c01b2a6db4ad/10da8a66715f4c8aa940b3bdae55c0f4.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/dolmen-de-bagneux-saumur-49-5585f005799f49e9a904b6a0fe7b5809",
    category: "Architecture & Heritage",
    title: "Dolmen de Bagneux, Saumur (49)",
    author: "Archéomatique",
    thumbnail: "https://media.sketchfab.com/models/5585f005799f49e9a904b6a0fe7b5809/thumbnails/8eeaa16824a24605b8dfea15db0a7bb3/59b156e98a7e4b72a817ad362ad481f6.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/angers-69737addc00544a5ba84322c828857bc",
    category: "Architecture & Heritage",
    title: "Angers",
    author: "ishan.bs2015",
    thumbnail: "https://media.sketchfab.com/models/69737addc00544a5ba84322c828857bc/thumbnails/48a47d50a6d14096b23506929a495eca/817f0a02de134aa8853640ce7fddbfae.jpeg",
  },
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
  {
    url: "https://sketchfab.com/3d-models/opera-de-paris-point-cloud-f2d533818fe74ab09a06a5d3d8938fe9",
    category: "Architecture & Heritage",
    title: "Opéra de Paris (Point Cloud)",
    author: "Benoît Rogez",
    thumbnail: "https://media.sketchfab.com/models/f2d533818fe74ab09a06a5d3d8938fe9/thumbnails/43175d7af5604cd5ac4618d8416bb0ed/720x405.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/paleontology-gallery-mnhn-paris-57947916b4ee43aabaed81b03a6286ec",
    category: "Architecture & Heritage",
    title: "Paleontology gallery - MNHN, Paris",
    author: "Benoît Rogez",
    thumbnail: "https://media.sketchfab.com/models/57947916b4ee43aabaed81b03a6286ec/thumbnails/bacde5edeb7a410f914961925458d310/720x405.jpeg",
  },

  // ── Nature & Landscape ────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/earth-5ce4b1465c83432d9bb7e3c30232c02b",
    category: "Nature & Landscape",
    title: "EARTH",
    author: "Stéphane Agullo",
    thumbnail: "https://media.sketchfab.com/models/5ce4b1465c83432d9bb7e3c30232c02b/thumbnails/e94831f2130f45de8b5fedbd79ab6fd3/2a79dab057154f2cbfa0c84eaad89d3f.jpeg",
  },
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

  // ── Vehicles & Mechanical ─────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/roger-penske-chevrolet-corvette-c2-clear-panel-d67b6ffac888459396b62f4a0b69f33e",
    category: "Vehicles & Mechanical",
    title: "Roger Penske Chevrolet Corvette C2 - Clear Panel",
    author: "billydanuarta4",
    thumbnail: "https://media.sketchfab.com/models/d67b6ffac888459396b62f4a0b69f33e/thumbnails/2a116d60b189450e8457922ad62c9f29/e5802fc88f3f492e9f28c25e60fe7a42.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/millennium-falcon-2c0783d083e44b959c691682b4cb1f16",
    category: "Vehicles & Mechanical",
    title: "Millennium Falcon",
    author: "fredbear1211",
    thumbnail: "https://media.sketchfab.com/models/2c0783d083e44b959c691682b4cb1f16/thumbnails/95de14437f9f40f9aed7028635688ece/7cd49e1e86b345b98cff914ccfd0729d.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/2025-bmw-m3-cs-touring-ebda8c29a8ef4ec789391e918d52ef55",
    category: "Vehicles & Mechanical",
    title: "2025 BMW M3 CS Touring",
    author: "Ddiaz Design",
    thumbnail: "https://media.sketchfab.com/models/ebda8c29a8ef4ec789391e918d52ef55/thumbnails/15e78fb6fe624a848f326380b87dee76/6c42188509884a8393eb4ecd8b69e5ab.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/2021-porsche-911-targa-4s-heritage-design-992-0e118f0e927645a1876a4f213cddb0f0",
    category: "Vehicles & Mechanical",
    title: "2021 Porsche 911 Targa 4S Heritage Design (992)",
    author: "Ddiaz Design",
    thumbnail: "https://media.sketchfab.com/models/0e118f0e927645a1876a4f213cddb0f0/thumbnails/8592a9ddfdaa404884ee0e3d270f3cee/3c430fbef42549a58c2405158bf7cb35.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/lamborghini-countach-5000qv-wwwvecarzcom-309d92b27c1041a3ab79b8919e7d92b5",
    category: "Vehicles & Mechanical",
    title: "Lamborghini Countach 5000QV | www.vecarz.com",
    author: "vecarz",
    thumbnail: "https://media.sketchfab.com/models/309d92b27c1041a3ab79b8919e7d92b5/thumbnails/62908f07ec504f298fc4f8f36df6381a/bceb9023b44b44e895763a49ce443faf.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/1965-ac-shelby-427-cobra-52245170145d412795cb5a3fa2c0835c",
    category: "Vehicles & Mechanical",
    title: "1965 AC Shelby 427 Cobra",
    author: "Ddiaz Design",
    thumbnail: "https://media.sketchfab.com/models/52245170145d412795cb5a3fa2c0835c/thumbnails/cf0c564bc5204bcda5c564a9739bb712/bb9d668bc83240379efd29206240c289.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/porsche-911-sc-engine-with-915-gearbox-5454444654c84c87bf84d1d9b1fc24eb",
    category: "Vehicles & Mechanical",
    title: "Porsche 911 SC Engine with 915 Gearbox",
    author: "PROKOP",
    thumbnail: "https://media.sketchfab.com/models/5454444654c84c87bf84d1d9b1fc24eb/thumbnails/926b00269d9b42b29c05a89d84e23666/121034196bfb442ba9d851cea06def6a.jpeg",
  },

  // ── Spaces & Environments ─────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/open-concept-modern-apartment-c0b5e259d6d7412a8c665c1875a0e1ca",
    category: "Spaces & Environments",
    title: "Open Concept Modern Apartment",
    author: "Zeps3D",
    thumbnail: "https://media.sketchfab.com/models/c0b5e259d6d7412a8c665c1875a0e1ca/thumbnails/9902168e3961451d8846f0ffdf1856ef/c81c8368a2d3482ea493320645ebf523.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/cyberpunk-city-fb512c49dcd54ce38f22a9f726d36d97",
    category: "Spaces & Environments",
    title: "Cyberpunk City",
    author: "golukumar",
    thumbnail: "https://media.sketchfab.com/models/fb512c49dcd54ce38f22a9f726d36d97/thumbnails/6b218e3bdcc34ac39bd384a4063c8605/330bc9bcaa514522978822748b236c21.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/cyberpunk-city-3f24e5c5bf924f46b30d9a392afa9624",
    category: "Spaces & Environments",
    title: "Cyberpunk City",
    author: "golukumar",
    thumbnail: "https://media.sketchfab.com/models/3f24e5c5bf924f46b30d9a392afa9624/thumbnails/7aeaab28ddc54de496bdaebfc2672943/bc36890b6a1a48b48fa3d09b63a92e12.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/f1-pit-stop-3de40c9f13a1438bb29382c378c49635",
    category: "Spaces & Environments",
    title: "F1 Pit Stop",
    author: "adambatham",
    thumbnail: "https://media.sketchfab.com/models/3de40c9f13a1438bb29382c378c49635/thumbnails/49b2faaf71514d268760e504d91b8d2d/de383ffd937e4ffabfdc8f64f375d44f.jpeg",
  },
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

  // ── Science ───────────────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/male-reproductive-system-b77f14ee1cf743ffbac365b045598c48",
    category: "Science",
    title: "Male reproductive system",
    author: "Ebers",
    thumbnail: "https://media.sketchfab.com/models/b77f14ee1cf743ffbac365b045598c48/thumbnails/fb8b17fa94994584ac6307a6c391b7ec/2ed9e7981cd54d619d31443bcffb6793.jpeg",
  },

  // ── Figures & People ──────────────────────────────────────────
  {
    url: "https://sketchfab.com/3d-models/whatareyoudoingstepbro-5a77caa8a12748d58c3dc09647f97202",
    category: "Figures & People",
    title: "whatareyoudoingstepbro???",
    author: "Schmoldt5000",
    thumbnail: "https://media.sketchfab.com/models/5a77caa8a12748d58c3dc09647f97202/thumbnails/120b6ec0fa30475b89b9db30527f47da/04ae2635dd3d4fadb370cb6d7fca459f.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/naked-korean-girl-sitting-eb8222ddb98e4e1fadadaaa413204d79",
    category: "Figures & People",
    title: "Naked Korean girl sitting",
    author: "Ns4w 3D",
    thumbnail: "https://media.sketchfab.com/models/eb8222ddb98e4e1fadadaaa413204d79/thumbnails/9322b32720ed4f769c93e346ded589b0/49d73186744848e496f3ab3788996055.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/cute-girl-sit-at-gym-3-d-scan-ec3adfadbbce491ebca21e22f3cd009b",
    category: "Figures & People",
    title: "Cute Girl Sit at Gym 3-D Scan",
    author: "Little Pig",
    thumbnail: "https://media.sketchfab.com/models/ec3adfadbbce491ebca21e22f3cd009b/thumbnails/d278dfb51cb441adac0360f2afb39b6e/79d3a0aabb6e461fbfab68d72aa8e252.jpeg",
  },
  {
    url: "https://sketchfab.com/3d-models/3d-nude-female-free-age-restricted-content-part5-152bb775741a4be0a72bf70f869fb89f",
    category: "Figures & People",
    title: "3D_nude_female_free_Age restricted content_part5",
    author: "VITU6018",
    thumbnail: "https://media.sketchfab.com/models/152bb775741a4be0a72bf70f869fb89f/thumbnails/2776968f1311477195dc68c96307eab1/e3b0a1ee06094b18801b8ea93ac276fb.jpeg",
  },
];
