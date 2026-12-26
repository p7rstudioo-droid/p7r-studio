const V='p7r-c7014ab391',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('p7r-')&&x!==V&&x!=='p7r-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){if(r.mode==='navigate')e.respondWith(caches.match('./',{cacheName:V}).then(c=>c||fetch(r)));else e.respondWith(caches.match(r,{cacheName:V,ignoreSearch:true}).then(c=>c||fetch(r)));return}
 if(/^fonts[.](googleapis|gstatic)[.]com$/.test(u.hostname))e.respondWith(caches.open('p7r-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}))))});
