const CACHE='logset-ios-20261230-1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('logset-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
// Uebungsbilder: sofort aus dem Speicher zeigen, im Hintergrund neu laden. Ein ausgetauschtes Bild erscheint beim naechsten Anzeigen.
const BILDER='uebungsbilder';
async function bild(e,r){const c=await caches.open(BILDER);const hit=await c.match(r);
 const neu=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.ok)await c.put(r,res.clone());else if(res.status===404)await c.delete(r);return res;});
 if(hit){e.waitUntil(neu.catch(()=>{}));return hit;}return neu;}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===self.location.origin&&u.pathname.includes('/bilder/')){e.respondWith(bild(e,r));return;}
 if(r.mode==='navigate'&&u.origin===self.location.origin){e.respondWith((async()=>{try{const res=await fetch(r);if(res.ok){const c=await caches.open(CACHE);await c.put('./index.html',res.clone());}return res;}catch(_){return (await caches.match('./index.html'))||Response.error();}})());return;}
 if((u.origin===self.location.origin&&u.pathname.startsWith(new URL(self.registration.scope).pathname))){e.respondWith((async()=>{const hit=await caches.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok){const c=await caches.open(CACHE);await c.put(r,res.clone());}return res;})());}
});