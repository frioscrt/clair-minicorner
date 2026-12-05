// Sunny Farm: network first, cache as fallback so the game opens without wifi.
const C = "minicorner-sunnyfarm-v14";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "index.html", "config.js", "pixel.js", "pixel2.js", "pixel3.js", "fx.js", "market.js", "orders.js", "icons.js", "sound.js", "sky.js", "fonts/pixelify-latin.woff2", "fonts/pixelify-latin-ext.woff2", "icon.svg", "manifest.webmanifest"]).catch(() => {}))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
