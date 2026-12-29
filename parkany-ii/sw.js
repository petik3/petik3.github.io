// A mentett változatot a saját mappáján belül szolgáljuk ki.
const base=self.registration.scope;
const prefix='parkany-ii:'+base+':';
const version=prefix+'07f5527ac60b3a90';
const files=["Earcut-LICENSE.txt","assets/city.worker-BttkusD8.js","assets/index-CTALmKJU.js","assets/index-Du4OaRlb.css","bird0.bin","bird1.bin","bird2.bin","data/city.bin","data/jozsef.json","data/streets.json","hangok/Forrasok.md","hangok/bugas-0.wav","hangok/bugas-1.wav","hangok/csengo.wav","hangok/szarka-0.wav","hangok/traffic.mp3","hangok/varju-0.wav","ikon-180.png","ikon-192.png","ikon-512.png","index.html","manifest.webmanifest","naplo/baross.webp","naplo/bors.webp","naplo/duna.webp","naplo/ferenc.webp","naplo/feszek.webp","naplo/fiokak.webp","naplo/forgalom.webp","naplo/gesztenyes.webp","naplo/jozsef.webp","naplo/kapu.webp","naplo/kiskorut.webp","naplo/orczy.webp","naplo/orias.webp","naplo/palotak.webp","naplo/piac.webp","naplo/szarnyhid.webp","naplo/tornyok.webp","naplo/ujbuda.webp"].map(p=>new URL(p,base).href);
const index=new URL('index.html',base).href;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(c=>c.addAll(files.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('Range'))return;
  const url=new URL(req.url);
  url.search='';
  const key=url.href===base?index:url.href;
  if(!files.includes(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    const saved=await cache.match(key);
    return saved||fetch(req);
  })());
});
