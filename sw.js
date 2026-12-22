const C='pulso-protegida-20e5add9ddf0';const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
// La página se pide primero a internet, para no mostrar una versión vieja; sin señal (o si tarda 5 segundos) se usa la guardada.
async function pagina(){
  const guardada=()=>caches.open(C).then(c=>c.match('./index.html'));
  try{const r=await fetch('./index.html',{cache:'no-store',signal:AbortSignal.timeout(5000)});if(r.ok)return r;return (await guardada())||r;}
  catch(x){return (await guardada())||Response.error();}
}
self.addEventListener('fetch',e=>{e.respondWith(e.request.mode==='navigate'?pagina():caches.match(e.request).then(r=>r||fetch(e.request)));});
