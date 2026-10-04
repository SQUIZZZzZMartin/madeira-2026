// Service Worker – Madeira 2026 Reiseführer
// Network-First-Strategie: immer die aktuelle Version laden, wenn online.
// Nur wenn kein Netz da ist (z.B. Wandern, Flug), wird aus dem Cache bedient.

var CACHE_NAME = "madeira-2026-v4";

var CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./pages/reise.html",
  "./pages/buchungen.html",
  "./pages/tage.html",
  "./pages/sehenswuerdigkeiten.html",
  "./pages/restaurants.html",
  "./pages/karten.html",
  "./pages/tage/tag-01.html",
  "./pages/tage/tag-02.html",
  "./pages/tage/tag-03.html",
  "./pages/tage/tag-04.html",
  "./pages/tage/tag-05.html",
  "./pages/tage/tag-06.html",
  "./pages/tage/tag-07.html"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) { return key !== CACHE_NAME; })
          .map(function (key) { return caches.delete(key); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        if (response && response.status === 200) {
          var responseClone = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});
