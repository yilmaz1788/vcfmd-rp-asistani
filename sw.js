// Önce ağdan al (güncelleme hemen görünür); ağ yoksa veya 3 sn'de yanıt gelmezse önbellekten.
const AD='rp-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const kutu=await caches.open(AD),eski=await kutu.match(r);
    const ag=fetch(r,{cache:'no-cache'}).then(y=>{if(y.ok)kutu.put(r,y.clone());return y});
    if(!eski)return ag;
    e.waitUntil(ag.catch(()=>{}));
    return Promise.race([ag.catch(()=>eski),new Promise(c=>setTimeout(()=>c(eski),3000))]);
  })());
});
