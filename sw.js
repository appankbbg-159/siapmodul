/* SiapAjar: selalu mengambil versi terbaru bila ada internet, memakai simpanan bila tidak. */
const NAMA = 'siapajar-berkas-v1';
const BERKAS = ['./', 'index.html', 'data.js?v=20261229', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(NAMA).then(c => c.addAll(BERKAS.map(b => new Request(b, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Aplikasi lain di alamat yang sama punya simpanan sendiri: hanya hapus milik SiapAjar
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('siapajar-') && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const simpanan = () => caches.match(e.request, { cacheName: NAMA }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html', { cacheName: NAMA }) : undefined));
  e.respondWith((async () => {
    const jaringan = fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const salinan = r.clone(); e.waitUntil(caches.open(NAMA).then(c => c.put(e.request, salinan))); }
      return r;
    });
    const lambat = new Promise(ok => setTimeout(ok, 5000));
    try {
      const r = await Promise.race([jaringan, lambat]);
      return r || (await simpanan()) || (await jaringan);
    } catch (err) {
      return (await simpanan()) || Response.error();
    }
  })());
});
