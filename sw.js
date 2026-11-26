const C='mis-cuentas-3';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mis-cuentas-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const font=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url);
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(font){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,copy)))}return res})))});
