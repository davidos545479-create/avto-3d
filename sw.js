// сразу из памяти телефона (работает без интернета), новая версия качается в фоне и видна при следующем открытии
const C='avto3d',F=['./','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const n=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const k=r.clone();await (await caches.open(C)).put(e.request,k)}return r});
 e.waitUntil(n.catch(()=>{}));e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||n))});
