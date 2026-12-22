// Offline cache for Thornwall. A new game build changes VERSION, which refreshes the cache.
const VERSION = 'thornwall-8b9efab752';
const FILES = ["./", "index.html", "manifest.webmanifest", "fonts.css", "LilitaOne-400.woff2", "Nunito-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "CopyShader.js", "EffectComposer.js", "GLTFLoader.js", "LuminosityHighPassShader.js", "RenderPass.js", "ShaderPass.js", "SkeletonUtils.js", "UnrealBloomPass.js", "three.min.js", "adventurer.glb", "armored_bee.glb", "barrel.glb", "barrels.glb", "bat.glb", "bee.glb", "blob_wizard.glb", "cactus.glb", "campfire.glb", "chest.glb", "column.glb", "column_broken.glb", "crab.glb", "crate.glb", "crystal.glb", "crystal_rock.glb", "demon.glb", "dragon.glb", "dragon_whelp.glb", "fence.glb", "flower_red.glb", "fluffy_flyer.glb", "ghost.glb", "ghost_skull.glb", "goblin.glb", "hooded_adventurer.glb", "husky.glb", "imp.glb", "kit_ca.glb", "kit_td.glb", "log.glb", "monarch.glb", "mushroom_red.glb", "obelisk.glb", "orc_brute.glb", "pirate.glb", "pumpkin.glb", "rock_tall.glb", "rogue.glb", "skeleton.glb", "skeleton_crew.glb", "slime_green.glb", "stump.glb", "tent.glb", "wolf.glb", "wyvern.glb", "yeti.glb", "grass.jpg", "sand.jpg", "toon0.webp", "toon1.webp", "toon2.webp", "toon3.webp", "toon4.webp", "toon5.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network first for the page itself (so updates arrive), cache first for everything else
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
