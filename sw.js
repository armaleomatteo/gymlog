const CV='gymlog-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CV).then(c=>Promise.all(['./','index.html','manifest.webmanifest','icon-192.png','apple-touch-icon.png','esercizi.json','alimenti.json'].map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CV).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.hostname.endsWith('supabase.co')||u.hostname.includes('openfoodfacts'))return;
if(u.origin===location.origin||/jsdelivr|gstatic|googleapis/.test(u.hostname)){
e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CV).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))}});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){}
e.waitUntil(self.registration.showNotification(d.title||'GymLog',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:d}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};let u=self.registration.scope;
if(d.act)u+='?act='+encodeURIComponent(d.act);else if(d.pill)u+='?pill='+encodeURIComponent(d.pill);else if(d.water)u+='?water=1';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){if(c.navigate)c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
