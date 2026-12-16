
Sw
 · JS
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){}
e.waitUntil(self.registration.showNotification(d.title||'GymLog',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:d}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};let u=self.registration.scope;
if(d.act)u+='?act='+encodeURIComponent(d.act);else if(d.pill)u+='?pill='+encodeURIComponent(d.pill);else if(d.water)u+='?water=1';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){if(c.navigate)c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
