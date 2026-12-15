// Offline cache for Thornwall. A new game build changes VERSION, which refreshes the cache.
const VERSION = 'thornwall-e3b02a1708';
const FILES = ["./", "index.html", "manifest.webmanifest", "fonts.css", "LilitaOne-400.woff2", "Nunito-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "CopyShader.js", "EffectComposer.js", "LuminosityHighPassShader.js", "RenderPass.js", "ShaderPass.js", "UnrealBloomPass.js", "three.min.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network first for the page itself (so updates arrive), cache first for everything else
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
