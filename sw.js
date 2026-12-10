const CACHE = "slonce-kalkulator-v12";
const FILES = ["./","index.html","xlsx.full.min.js","pdfmake.min.js","vfs_fonts.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.delete("kpv-v11").then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET") return;
  const url = new URL(e.request.url), scope = new URL(self.registration.scope);
  if(url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if(e.request.mode === "navigate"){
    e.respondWith(fetch(e.request).catch(async () => (await caches.open(CACHE)).match("index.html")));
  }else if(FILES.some(path => new URL(path, scope).pathname===url.pathname)){
    e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request)) || fetch(e.request)));
  }
});
