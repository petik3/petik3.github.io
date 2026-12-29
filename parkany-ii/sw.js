// A mentett változatot a saját mappáján belül szolgáljuk ki.
const base=self.registration.scope;
const prefix='parkany-ii:'+base+':';
const version=prefix+'9cf205fc2c7cf211';
const files=["Earcut-LICENSE.txt","assets/city.worker-PZBO5Aek.js","assets/index-CAC2EO0_.css","assets/index-CZB4Xcft.js","bird0.bin","bird1.bin","bird2.bin","data/buda.dem","data/buda.json","data/city.bin","data/hegy.dem","data/hegy.json","data/jozsef.json","data/streets.json","hangok/Forrasok.md","hangok/bugas-0.wav","hangok/bugas-1.wav","hangok/csengo.wav","hangok/szarka-0.wav","hangok/traffic.mp3","hangok/varju-0.wav","ikon-180.png","ikon-192.png","ikon-512.png","index.html","manifest.webmanifest","naplo/bakats.webp","naplo/ballon.webp","naplo/baross.webp","naplo/becsikapu.webp","naplo/bors.webp","naplo/deakter.webp","naplo/duna.webp","naplo/dunapart.webp","naplo/ferenc.webp","naplo/feszek.webp","naplo/fiokak.webp","naplo/forgalom.webp","naplo/garay.webp","naplo/gazdagret.webp","naplo/gerinc.webp","naplo/gesztenyes.webp","naplo/gozsdu.webp","naplo/hosok.webp","naplo/jozsef.webp","naplo/kaptato.webp","naplo/kapu.webp","naplo/kelenfold.webp","naplo/kiralylany.webp","naplo/kiskorut.webp","naplo/kisvasut.webp","naplo/kozossegikert.webp","naplo/liget.webp","naplo/lipot.webp","naplo/muterem.webp","naplo/orczy.webp","naplo/orias.webp","naplo/palotak.webp","naplo/piac.webp","naplo/rozsak.webp","naplo/sashegy.webp","naplo/siklo.webp","naplo/somloi.webp","naplo/szarnyhid.webp","naplo/tanuszoda.webp","naplo/terasz.webp","naplo/terez.webp","naplo/tevetorony.webp","naplo/tornyok.webp","naplo/ujbuda.webp","naplo/zikkurat.webp"].map(p=>new URL(p,base).href);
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
