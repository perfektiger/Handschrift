const NAME="handschrift-a3333daf0dc9",DATEIEN=["./","index-04GhNNM3.js","arbeiter-DUn4tZgJ.js","index-I7Waz-B6.css","apple-touch-icon.png","icon-192.png","icon-512.png","manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('handschrift-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(NAME).then(c=>e.request.mode==='navigate'?c.match('./',{ignoreVary:true}):c.match(e.request,{ignoreVary:true})).then(a=>a||fetch(e.request)))});
