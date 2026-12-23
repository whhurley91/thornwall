// Offline cache for Thornwall. A new game build changes VERSION, which refreshes the cache.
const VERSION = 'thornwall-8387bdbb79';
const FILES = ["./", "index.html", "manifest.webmanifest", "fonts.css", "LilitaOne-400.woff2", "Nunito-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "CopyShader.js", "EffectComposer.js", "GLTFLoader.js", "LuminosityHighPassShader.js", "RenderPass.js", "ShaderPass.js", "SkeletonUtils.js", "UnrealBloomPass.js", "three.min.js", "adventurer.glb", "armored_bee.glb", "barrel.glb", "barrels.glb", "bat.glb", "bee.glb", "blob_wizard.glb", "cactus.glb", "campfire.glb", "chest.glb", "column.glb", "column_broken.glb", "crab.glb", "crate.glb", "crystal.glb", "crystal_rock.glb", "demon.glb", "dragon.glb", "dragon_whelp.glb", "fence.glb", "flower_red.glb", "fluffy_flyer.glb", "ghost.glb", "ghost_skull.glb", "goblin.glb", "hooded_adventurer.glb", "husky.glb", "imp.glb", "kit_ca.glb", "kit_td.glb", "log.glb", "monarch.glb", "mushroom_red.glb", "obelisk.glb", "orc_brute.glb", "pirate.glb", "pumpkin.glb", "rock_tall.glb", "rogue.glb", "skeleton.glb", "skeleton_crew.glb", "slime_green.glb", "stump.glb", "tent.glb", "wolf.glb", "wyvern.glb", "yeti.glb", "grass.6c5864e341.jpg", "map_festival.9763fe1cc3.webp", "map_frontier.14f5a9ba2a.webp", "map_rift.00f8fcd2ff.webp", "map_shallows.bc13652cd8.webp", "map_summits.c5570071f8.webp", "sand.8aa2a953d5.jpg", "title.68b64974e8.webp", "toon0.03272bb93e.webp", "toon1.f43dd88cf7.webp", "toon10.2e540090dc.webp", "toon11.5c0cb18a89.webp", "toon12.f81ed81883.webp", "toon2.89f55d6b6b.webp", "toon3.6cec8d6970.webp", "toon4.bab66fa5f5.webp", "toon5.62fa22a2ab.webp", "toon6.aac9bc5627.webp", "toon7.07ec7776c2.webp", "toon8.f901b5ac9b.webp", "toon9.d6ff92e819.webp"];
// Art files have a fingerprint in their name, so a saved copy is always right and is reused. Everything else is fetched
// fresh, past the browser's own short-term cache, which can still hold files from the last version.
const PRINTED = /\.[0-9a-f]{10}\.\w+$/;
async function save(c, f) {
  const old = PRINTED.test(f) && await caches.match(f); if (old) return c.put(f, old);
  const r = await fetch(new Request(f, { cache: PRINTED.test(f) ? 'default' : 'reload' })); if (!r.ok) throw new Error(f + ' ' + r.status); return c.put(f, r);
}
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(async c => { const q = FILES.slice(); await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (q.length) await save(c, q.shift()); })); }).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network first for the page itself (so updates arrive), this version's saved files first for everything else
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.open(VERSION).then(c => c.match('index.html')))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
