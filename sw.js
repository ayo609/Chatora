/* Chatora service worker: makes the app installable and lets the page open when you are offline.
   It always tries the network first, so you never get stuck on an old version. */
const CACHE='chatora-v8';
const SHELL=['chat.html','manifest.webmanifest','chatora-logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;   /* never touch Firebase / Google / CDN requests */
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{})}return res}).catch(()=>caches.match(r).then(h=>h||(r.mode==='navigate'?caches.match('chat.html'):undefined))))});
