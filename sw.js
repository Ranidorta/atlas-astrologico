// =====================================================================
// Service Worker do Atlas Astrológico
// Estratégia: pré-cache de TODOS os arquivos na instalação (lista gerada
// por tools/gerar_cache.py em precache-manifest.js) + cache-first.
// A versão muda sempre que algum arquivo muda -> atualização automática.
// =====================================================================
importScripts('precache-manifest.js'); // define self.ATLAS_VERSION e self.ATLAS_FILES
const CACHE = 'atlas-' + self.ATLAS_VERSION;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(self.ATLAS_FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('atlas-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.endsWith('.mp4')) return; // vídeos: direto da rede (o iPad pede por partes)
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') return (await cache.match('index.html')) || (await cache.match('offline.html'));
      throw err;
    }
  })());
});
