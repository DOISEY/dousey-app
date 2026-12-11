// Service worker minimal : l'application s'installe, mais les donnees ne sont jamais mises en cache.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
