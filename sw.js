// Offline-Cache. Bei JEDER Änderung an App-Dateien die Versionsnummer hochzählen.
const CACHE = "neuralworks-v11";
const PYODIDE = "neuralworks-pyodide-314.0.8";
const FILES = ["./", "index.html", "styles.css", "manifest.json", "js/app.js", "js/py.js", "js/pyworker.js",
  "data/stufen.js", "data/glossar.js", "data/s0.js", "data/s0b.js", "data/s1.js", "data/s1b.js", "data/s2.js", "data/spick.js", "data/dateien.mjs", "fonts/bricolage.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== PYODIDE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Pyodide (ca. 14 MB) ändert sich nur mit neuer Version: Cache zuerst, Netz nur beim ersten Mal
  if (url.pathname.includes("/vendor/pyodide/")) {
    e.respondWith(caches.open(PYODIDE).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  // App-Dateien: Netz zuerst (Updates kommen sofort an), offline aus dem Cache
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
