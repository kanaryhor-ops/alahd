var V="alahd-v3",F=["./","index.html","firebase-config.js","manifest.webmanifest","icon-192.png","icon-512.png","adhan.mp3","quran.json","nahj.json"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(function(cs){return cs.length?cs[0].focus():clients.openWindow("./")}))});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);
 if(e.request.method!=="GET"||!(u.origin===location.origin||u.hostname==="www.gstatic.com"))return;
 e.respondWith(fetch(e.request).then(function(n){var cp=n.clone();caches.open(V).then(function(c){c.put(e.request,cp)});return n}).catch(function(){return caches.match(e.request)}))});
