const V="book-d52851396c",F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("book-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;const own=u.origin===location.origin;if(!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
const put=r=>{if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r};
if(own)e.respondWith(fetch(q).then(put).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match("./"))));else e.respondWith(caches.match(q).then(r=>r||fetch(q).then(put)))});
