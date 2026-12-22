const CV='gymlog-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CV).then(c=>Promise.all(['./','index.html','manifest.webmanifest','icon-192.png','apple-touch-icon.png','esercizi.json','alimenti.json','m/fur-brown-body.png','m/fur-brown-arm.png','m/fur-brown-armR.png','m/fur-brown-ears.png','m/fur-brown-head.png','m/eyes-open.png','m/eyes-blink.png','m/eyes-happy.png','m/eyes-sleep.png','m/mouth-smile.png','m/mouth-open.png','m/mouth-grin.png','m/mouth-o.png','m/mouth-sleep.png','m/bg-gym.png','m/ic-fire.png','m/ic-drop.png','m/ic-pill.png','m/ic-tennis.png','m/ic-trophy.png','m/ic-coin.png','m/ic-ok.png','m/ic-moon.png','m/ic-star.png','m/ic-chest.png','m/ic-bear.png','m/ic-m1.png','m/ic-m2.png','m/ic-m3.png','m/ic-bolt.png','m/ic-crown.png','m/ic-party.png','m/ic-sq1.png','m/ic-sq2.png','m/ic-sq3.png','m/ic-sq4.png'].map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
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
