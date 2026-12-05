// Sunny Farm: network first (always checks for a new version), cache as fallback so the game opens without wifi.
const C = "minicorner-sunnyfarm-v18";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "index.html", "config.js", "pixel.js", "pixel2.js", "pixel3.js", "kitchen-art.js", "fx.js", "market.js", "kitchen.js", "orders.js", "icons.js", "sound.js", "sky.js", "fonts/pixelify-latin.woff2", "fonts/pixelify-latin-ext.woff2", "fonts/jersey15-latin.woff2", "icon.svg", "manifest.webmanifest"].map(u => new Request(u, { cache: "no-cache" }))).catch(() => {}))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  // cache "no-cache": ask GitHub every time, so a new version shows on the next open (not 10 minutes later)
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
