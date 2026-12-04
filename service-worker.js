const cacheName = "treino-pro-v3-20261204-5-v331";
const assets = ["./", "index.html", "styles.css", "app.js", "manifest.json", "icon.svg", "guided.js", "guided.css"];
self.addEventListener("install", event => event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate", event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("treino-pro-")&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch", event=>{
 const r=event.request;
 if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==="navigate"){event.respondWith(fetch(r,{cache:"no-store"}).catch(async()=>{const cache=await caches.open(cacheName);return (await cache.match("index.html"))||(await cache.match("./"))||Response.error();}));return;}
 event.respondWith(caches.open(cacheName).then(async cache=>{const hit=await cache.match(r);return hit||fetch(r);}));
});
