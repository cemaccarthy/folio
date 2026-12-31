const V = "folio-v2.0.0";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./assets/icon.svg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "api.github.com") return; // never cache API calls or tokens
  if (url.origin === location.origin) {
    if (e.request.mode === "navigate") {
      e.respondWith(
        fetch(e.request).then(r => {
          const c = r.clone();
          caches.open(V).then(k => k.put("./index.html", c));
          return r;
        }).catch(() => caches.match("./index.html"))
      );
      return;
    }
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
        const c = r.clone();
        caches.open(V).then(k => k.put(e.request, c));
        return r;
      }))
    );
    return;
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.match(e.request).then(hit => {
        const net = fetch(e.request).then(r => {
          const c = r.clone();
          caches.open(V).then(k => k.put(e.request, c));
          return r;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});