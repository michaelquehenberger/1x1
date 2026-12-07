// Offline-Unterstützung für die 1x1 Champions Arena.
// Immer zuerst aus dem Internet laden (damit Updates sofort ankommen),
// ohne Internet die zuletzt gespeicherte Version verwenden.
const CACHE = 'arena-v14';
const FILES = [
    './',
    './index.html',
    './manifest.webmanifest',
    './icons/icon.svg',
    './icons/icon-180.png',
    './icons/icon-192.png',
    './icons/icon-512.png'
];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
    event.respondWith(
        // "no-store": am Server immer die neueste Fassung holen, nicht aus dem Browser-Zwischenspeicher
        fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' }))
            .then(res => {
                if (res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE).then(cache => cache.put(req, copy));
                }
                return res;
            })
            .catch(() => caches.match(req, { ignoreSearch: true })
                .then(hit => hit || caches.match('./index.html')))
    );
});
