/* Kadi Research Studio service worker.
 *
 * Deliberately minimal: it exists to make the app installable and to serve a
 * cached shell when the network is gone. API traffic is never intercepted so
 * auth cookies and AI drafts always hit the real server.
 */
const CACHE = "kadi-runtime-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches
            .open(CACHE)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(() =>
        caches
          .match(url.pathname)
          .then((cached) => cached || caches.match("/"))
          .then((cached) => cached || Response.error()),
      ),
  );
});
