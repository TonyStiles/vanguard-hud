// sw.js — service worker: pre-cache all app files, then serve cache-first

const CACHE = "vanguard-hud-v10";

const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/theme.css",
  "./css/layout.css",
  "./css/panels.css",
  "./css/animations.css",
  "./js/app.js",
  "./js/parser.js",
  "./js/render.js",
  "./js/state.js",
  "./classes/index.js",
  "./classes/ronin.js",
  "./classes/sentinel.js",
  "./classes/champion.js",
  "./classes/hunter.js",
  "./classes/nomad.js",
  "./classes/witch.js",
  "./classes/wuxia.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  // Only handle same-origin GET requests
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    }),
  );
});
