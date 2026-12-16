const CACHE_NAME = "app-musica-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./views/biblioteca.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192x192.png",
  "./icons/icon-512x512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
        ),
      ),
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("jamendo.com")) return;
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
