const NAME="handschrift-4a3e3cb4631d",DATEIEN=["./","index-CAWtT8Ww.js","es-avzY8fyo.js","goodnotes--MEhAEcJ.js","pdf-Cq5LNQpC.js","png-B298_1lQ.js","vorlage-DPESBz7w.js","arbeiter-BKrOrk5t.js","index-DVoqOB9F.css","pdf.worker.min-dMfbw8F2.js","apple-touch-icon.png","icon-192.png","icon-512.png","manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('handschrift-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(NAME).then(c=>e.request.mode==='navigate'?c.match('./',{ignoreVary:true}):c.match(e.request,{ignoreVary:true})).then(a=>a||fetch(e.request)))});
