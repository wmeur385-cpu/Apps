const C="pv-app-0.2.0",W="patio-de-voo-mundo",A=["./","index.html","app.js","manifest.webmanifest","icone.svg","../../mundo/balsa-nova/g1.0-637c5b0d/municipio.json","../../mundo/balsa-nova/g1.0-637c5b0d/pontos.json","../../mundo/balsa-nova/g1.0-637c5b0d/horizonte.glb","../../mundo/balsa-nova/g1.0-637c5b0d/sede/fisica.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("pv-app-")&&k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
async function mundo(e){const r=await caches.match(e.request).catch(()=>null);if(r)return r;const x=await fetch(e.request);
 if(x.ok){const y=x.clone();e.waitUntil(caches.open(W).then(c=>c.put(e.request,y)).catch(()=>{}))}return x}
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=e.request.url;
 if(u.includes("/mundo/")){e.respondWith(mundo(e).catch(()=>fetch(e.request)));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)).catch(()=>fetch(e.request)))});