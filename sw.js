const cacheName = 'yiasou-v2';
const assets = ['./', './index.html', './manifest.webmanifest', './icon.svg', './come-here-google.mp3', ...Array.from({length: 9}, (_, i) => `./audio/sentence-${i + 1}.mp3`)];
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('yiasou-') && key !== cacheName).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || !assets.some(path => new URL(path, self.registration.scope).href === event.request.url)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    try {
      const response = await fetch(event.request);
      if(response.ok && response.status === 200) await cache.put(event.request, response.clone());
      if(response.ok) return response;
    } catch {}
    return (await cache.match(event.request)) || Response.error();
  }));
});
