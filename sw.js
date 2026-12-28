// Red primero y copia guardada si no hay conexión. Subir V con cada versión.
const V='linea-3',F=['./','index.html','estilo.css?v=3','datos.js?v=2','app.js?v=3','vocabulario.js?v=3','logo.js?v=3','qrcode.min.js','jost.woff2','escolar.woff2','icono-mapa.svg','manifest-3.webmanifest','icono-192.png?v=3','icono-512.png?v=3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('linea-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
