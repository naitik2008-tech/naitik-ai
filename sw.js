// Network-first so updates reach installed apps right away; on a slow or missing network the saved copy opens instead
const C='naiqora-v9';
const CORE=['./','index.html','features.js','patch.js','vfx.js','manifest.json','logo.png','icon-192.png','privacy.html'];
const WAIT=4000; // after 4 seconds of waiting, show the saved copy (the new one is still saved for next time)
let slowUntil=0; // once the network has proved slow, the next files do not each wait 4 seconds again
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(e.request).then(r=>{if(r.status===200&&!u.search){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));}return r;});
  const saved=()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
  e.respondWith(new Promise(give=>{
    const t=setTimeout(()=>saved().then(m=>{if(m){slowUntil=Date.now()+20000;give(m);}}),Date.now()<slowUntil?300:WAIT);
    net.then(r=>{clearTimeout(t);give(r);},()=>{clearTimeout(t);saved().then(m=>give(m||Response.error()));});
  }));
  e.waitUntil(net.catch(()=>{}));
});
