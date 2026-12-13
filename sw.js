'use strict';
const PREFIX='talk-gacha-'+self.registration.scope+'-';
const CACHE=PREFIX+'v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){
  event.respondWith(fetch(req).then(res=>{if(!res.ok)throw Error('network');const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put('./index.html',copy)));return res}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;
 }
 event.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(req);if(hit)return hit;return fetch(req)}));
});
