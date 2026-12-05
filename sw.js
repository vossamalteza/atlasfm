// Service worker mínimo: só deixa o MALTAFM instalável. Não guarda cache, então atualizações chegam na hora.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
