/* Retires the old app service worker that used to live at this address, so the landing page shows instead of the cached app. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil((async function(){
 var k=await caches.keys();await Promise.all(k.map(function(n){return caches.delete(n)}));
 await self.registration.unregister();
 var cs=await self.clients.matchAll({type:"window"});cs.forEach(function(c){c.navigate(c.url)});
})())});
