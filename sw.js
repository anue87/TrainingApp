const CACHE='logset-ios-20261219-1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('logset-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'&&u.origin===self.location.origin){e.respondWith((async()=>{try{const res=await fetch(r);if(res.ok){const c=await caches.open(CACHE);await c.put('./index.html',res.clone());}return res;}catch(_){return (await caches.match('./index.html'))||Response.error();}})());return;}
 if((u.origin===self.location.origin&&u.pathname.startsWith(new URL(self.registration.scope).pathname))){e.respondWith((async()=>{const hit=await caches.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok){const c=await caches.open(CACHE);await c.put(r,res.clone());}return res;})());}
});