// The kill-switch (the A213 pattern, phase 4). The old siliconwat.dev was an app that installed a service worker here at
// /sw.js and precached its pages, so a returning visitor's phone would keep showing the OLD site. A browser re-checks this
// file on every visit; this version installs at once, drops every cache, unregisters itself and reloads the open pages,
// so the next view comes from the network. The new site registers no service worker (scripts/check-dist.mjs fails the build if a page tries).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
