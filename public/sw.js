// Service worker mínimo de ionmaxultimate.com.
// Existe para que el sitio sea instalable como PWA (Chrome/Edge/Android).
// No cachea nada: las páginas siempre se piden a la red para no servir
// contenido viejo ni romper el deploy.
const CACHE_VERSION = 'ion-max-landing-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Passthrough: no interceptamos peticiones, solo cumplimos el requisito
// de tener un fetch handler para la instalabilidad PWA.
self.addEventListener('fetch', () => {});
