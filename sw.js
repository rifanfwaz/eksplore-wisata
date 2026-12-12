// Service worker: menyimpan file aplikasi agar bisa dibuka lagi tanpa internet.
// Naikkan VERSI setiap kali file aplikasi berubah supaya cache lama diganti.

const VERSI = 'ew-v1.0.0';
const CADANGAN = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/theme.css',
  'css/base.css',
  'css/components.css',
  'css/screens.css',
  'js/main.js',
  'data/destinations.json',
  'assets/images/logo.png',
  'assets/images/scene.jpg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSI).then((c) => c.addAll(CADANGAN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((nama) => Promise.all(nama.filter((n) => n !== VERSI).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return; // peta, font, dan cuaca selalu lewat jaringan

  // Jaringan dulu, cache sebagai cadangan; hasil baru disimpan.
  e.respondWith(
    fetch(request)
      .then((res) => {
        const salinan = res.clone();
        caches.open(VERSI).then((c) => c.put(request, salinan));
        return res;
      })
      .catch(() => caches.match(request).then((hit) => hit || caches.match('index.html'))),
  );
});
