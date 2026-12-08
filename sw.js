// Guarda el juego en las gafas para poder abrirlo sin internet después de la primera visita
const CACHE = 'moto-segura-v14';
const CORE = ['./', './index.html', './manifest.webmanifest', './lib/three.module.min.js', './lib/three.core.min.js', './lib/addons/utils/BufferGeometryUtils.js', './lib/addons/loaders/GLTFLoader.js', './lib/addons/geometries/RoundedBoxGeometry.js', './icons/icon-192.png', './icons/icon-512.png',
  './assets/props/aire.glb', './assets/props/barrera.glb', './assets/props/caja_electrica.glb', './assets/props/carro_bus.glb', './assets/props/carro_cubierto.glb', './assets/props/carro_logan.glb', './assets/props/carro_mazda.glb', './assets/props/carro_spark.glb', './assets/props/carro_taxi.glb', './assets/props/hidrante.glb', './assets/props/llanta.glb', './assets/props/persiana.glb', './assets/props/persiana_grafiti.glb', './assets/props/piso_mojado.glb', './assets/props/silla.glb', './assets/tex/anden_c.jpg', './assets/tex/anden_n.jpg', './assets/tex/anden_r.jpg', './assets/tex/asfalto_c.jpg', './assets/tex/asfalto_n.jpg', './assets/tex/asfalto_r.jpg', './assets/tex/cielo.jpg', './assets/tex/cielo_lluvia.jpg', './assets/tex/entorno.jpg', './assets/tex/entorno_lluvia.jpg', './assets/tex/ladrillo_c.jpg', './assets/tex/mojado_r.jpg', './assets/tex/repello2_c.jpg', './assets/tex/repello_c.jpg', './assets/tex/teja_c.jpg', './assets/tex/teja_n.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const fromNet = req => fetch(req).then(res => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {   // la página se pide primero a internet (así llega la versión nueva); sin conexión sale de lo guardado
    e.respondWith(Promise.race([fromNet(e.request), new Promise((_, no) => setTimeout(no, 4000))]).catch(() => caches.match(e.request).then(h => h || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
