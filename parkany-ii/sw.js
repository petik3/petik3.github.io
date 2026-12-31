// A mentett változatot a saját mappáján belül szolgáljuk ki.
const base=self.registration.scope;
const prefix='parkany-ii:'+base+':';
const version=prefix+'944c12aa164a037a';
const files=["Earcut-LICENSE.txt","assets/city.worker-AyorvZ4y.js","assets/index-CAf3cJCm.js","assets/index-CN6VjS5j.css","belvaros.html","bird0.bin","bird1.bin","bird2.bin","data/buda.dem","data/buda.json","data/budaors.json","data/city.bin","data/hegy.dem","data/hegy.json","data/jozsef.json","data/partok.json","data/streets.json","hangok/Forrasok.md","hangok/bugas-0.wav","hangok/bugas-1.wav","hangok/csengo.wav","hangok/szarka-0.wav","hangok/traffic.mp3","hangok/udvar.mp3","hangok/varju-0.wav","ikon-180.png","ikon-192.png","ikon-512.png","index.html","manifest.webmanifest","naplo/adria.webp","naplo/alagnyugat.webp","naplo/allatkert.webp","naplo/antikvar.webp","naplo/aranyvilla.webp","naplo/arenaracs.webp","naplo/arpadhid.webp","naplo/atrium8.webp","naplo/attilaut.webp","naplo/babosudvar.webp","naplo/bah.webp","naplo/bakats.webp","naplo/ballon.webp","naplo/balnamuhely.webp","naplo/balta.webp","naplo/baross.webp","naplo/barossiv.webp","naplo/barossketto.webp","naplo/batthyanykert.webp","naplo/becsikapu.webp","naplo/bekekapolna.webp","naplo/biroiker.webp","naplo/bmei.webp","naplo/bmek.webp","naplo/bmekonyv.webp","naplo/bmeq.webp","naplo/bognar.webp","naplo/bors.webp","naplo/btk.webp","naplo/campuskeret.webp","naplo/capahaz.webp","naplo/charlesszallo.webp","naplo/cikaszhaz.webp","naplo/cirmos.webp","naplo/corvc.webp","naplo/corviniv.webp","naplo/corvinsarok.webp","naplo/corvinter.webp","naplo/csekonics.webp","naplo/csepel.webp","naplo/csomagposta.webp","naplo/czakokert.webp","naplo/deakkupola.webp","naplo/deakter.webp","naplo/delejlako.webp","naplo/delejvilla.webp","naplo/delivonat.webp","naplo/diofa.webp","naplo/diszletudvar.webp","naplo/duna.webp","naplo/dunapart.webp","naplo/emlektorony.webp","naplo/erkelfeny.webp","naplo/eszakipart.webp","naplo/evszakok.webp","naplo/falk.webp","naplo/fazekas.webp","naplo/ferenc.webp","naplo/ferenciek.webp","naplo/feszek.webp","naplo/fiokak.webp","naplo/fiumeikapolna.webp","naplo/fiumeisarok.webp","naplo/foherceg.webp","naplo/foldalatti.webp","naplo/fonciere.webp","naplo/forgalom.webp","naplo/forgoora.webp","naplo/fortunaduc.webp","naplo/foutca.webp","naplo/fovam.webp","naplo/futohaz.webp","naplo/fuvillaja.webp","naplo/ganzharom.webp","naplo/ganzhosszu.webp","naplo/ganzkerek.webp","naplo/ganzsirbolt.webp","naplo/garay.webp","naplo/gazdagret.webp","naplo/gellertperon.webp","naplo/gerinc.webp","naplo/gesztenyes.webp","naplo/gozsdu.webp","naplo/groedel.webp","naplo/gutenberg.webp","naplo/hangszeresz.webp","naplo/harangudvar.webp","naplo/haris.webp","naplo/harminckettes.webp","naplo/harsanyi.webp","naplo/hattyuhaz.webp","naplo/hegysor.webp","naplo/heimpal.webp","naplo/hold.webp","naplo/hosok.webp","naplo/hunyadipiac.webp","naplo/ikea.webp","naplo/illeserkely.webp","naplo/ilonkaut.webp","naplo/infopark.webp","naplo/iranytu.webp","naplo/irokboltja.webp","naplo/jak.webp","naplo/jandavilla.webp","naplo/jelky.webp","naplo/jelzoora.webp","naplo/jokaikor.webp","naplo/joskapu.webp","naplo/jozsef.webp","naplo/jozsefhaza.webp","naplo/jozsefpalya.webp","naplo/jozseftornyok.webp","naplo/kaptato.webp","naplo/kapu.webp","naplo/kaputemplom.webp","naplo/karakastorony.webp","naplo/kelenfold.webp","naplo/kemenysepro.webp","naplo/kepviselohaz.webp","naplo/kerepesierkely.webp","naplo/kesztyu.webp","naplo/ketkijarat.webp","naplo/kettestorony.webp","naplo/kettosudvar.webp","naplo/kirakatsor.webp","naplo/kiralylany.webp","naplo/kiskorut.webp","naplo/kisvasut.webp","naplo/kocsiszinfelul.webp","naplo/konyvkoto.webp","naplo/konyvudvar.webp","naplo/kopaszi.webp","naplo/korutonbelul.webp","naplo/kossuthbronz.webp","naplo/kozossegikert.webp","naplo/krauszudvar.webp","naplo/kristof.webp","naplo/krisztinakorut.webp","naplo/krudygang.webp","naplo/lagydel.webp","naplo/lajtakapu.webp","naplo/lanc19.webp","naplo/langor.webp","naplo/lepkegang.webp","naplo/liget.webp","naplo/lipot.webp","naplo/lisztpalota.webp","naplo/lorincpap.webp","naplo/lovardauveg.webp","naplo/lovasveranda.webp","naplo/ludoarena.webp","naplo/ludovikakapu.webp","naplo/luthertorony.webp","naplo/madach.webp","naplo/magdolna36.webp","naplo/magdolnatornac.webp","naplo/maimano.webp","naplo/markusovszky.webp","naplo/marvanyut.webp","naplo/merleg.webp","naplo/meszhazak.webp","naplo/metro4.webp","naplo/mikszathter.webp","naplo/modellvillamos.webp","naplo/molcampus.webp","naplo/mosas.webp","naplo/mtkterem.webp","naplo/muterem.webp","naplo/muzsika.webp","naplo/nador.webp","naplo/napfogo.webp","naplo/napkapu.webp","naplo/naploft.webp","naplo/napora.webp","naplo/napter.webp","naplo/net.webp","naplo/nyolcszog.webp","naplo/opera.webp","naplo/orasudvar.webp","naplo/oraudvar.webp","naplo/orcziotthon.webp","naplo/orczy.webp","naplo/orczyforum.webp","naplo/orczyvilla.webp","naplo/orias.webp","naplo/oriaslevel.webp","naplo/oromvilla.webp","naplo/orszaghazut.webp","naplo/otipalota.webp","naplo/paletta.webp","naplo/palmahaziv.webp","naplo/palmak.webp","naplo/palotak.webp","naplo/parkhaz.webp","naplo/patikaudvar.webp","naplo/patkoudvar.webp","naplo/pecztorony.webp","naplo/piac.webp","naplo/piaccsarnok.webp","naplo/piacnap.webp","naplo/pilvax.webp","naplo/postaduc.webp","naplo/postaudvar.webp","naplo/puskin.webp","naplo/racfurdo.webp","naplo/rakoczikonyv.webp","naplo/regiliszt.webp","naplo/regiposta.webp","naplo/regulyvilla.webp","naplo/remiz.webp","naplo/rezsokupola.webp","naplo/rigoudvar.webp","naplo/ritaudvar.webp","naplo/rokuskapolna.webp","naplo/rondella.webp","naplo/rozsak.webp","naplo/rudas.webp","naplo/saletrom.webp","naplo/sarkanyudvar.webp","naplo/sashegy.webp","naplo/sastorony.webp","naplo/sch.webp","naplo/setanyviz.webp","naplo/siklo.webp","naplo/sirkertiv.webp","naplo/skypark.webp","naplo/sohajok.webp","naplo/somloi.webp","naplo/stadion.webp","naplo/szalag.webp","naplo/szarnygep.webp","naplo/szarnyhid.webp","naplo/szechenyi.webp","naplo/szecska.webp","naplo/szell.webp","naplo/szenesvilla.webp","naplo/szentkiralyiszarny.webp","naplo/szigetkor.webp","naplo/sztaki.webp","naplo/tabantorony.webp","naplo/tadeors.webp","naplo/tanuszoda.webp","naplo/tavbeszelo.webp","naplo/telekibolt.webp","naplo/telekierkely.webp","naplo/terasz.webp","naplo/teraszok.webp","naplo/terez.webp","naplo/tereztemplom.webp","naplo/tevetorony.webp","naplo/thaliaiv.webp","naplo/tomotorony.webp","naplo/tornyok.webp","naplo/toronysziget.webp","naplo/ttk.webp","naplo/turayida.webp","naplo/ujbuda.webp","naplo/ullotulipan.webp","naplo/unger.webp","naplo/uraniakert.webp","naplo/uraniamozi.webp","naplo/ustream.webp","naplo/uvegcsarnok.webp","naplo/uveggolyo.webp","naplo/uvegteto.webp","naplo/vagany.webp","naplo/vagonetterem.webp","naplo/varalag.webp","naplo/varikapu.webp","naplo/vasashaz.webp","naplo/vasutraktar.webp","naplo/vetitogep.webp","naplo/vinci17.webp","naplo/vincierkely.webp","naplo/viragmuhely.webp","naplo/voros.webp","naplo/ybliv.webp","naplo/zeneudvar.webp","naplo/zikkurat.webp","naplo/zoldhid.webp","naplo/zoldudvar.webp","naplo/zrinyi.webp","terkep/index.html"].map(p=>new URL(p,base).href);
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
  // Map deep links such as belvaros.html#60000 share the cached HTML.
  url.search='';url.hash='';
  const maps=new URL('terkep/',base).href;
  const key=url.href===base?index:url.href===maps?maps+'index.html':url.href;
  if(key.startsWith(maps)&&key!==maps+'index.html'){
    const slug=key.slice(maps.length).match(/^([a-z]+)\.html$/)?.[1];
    if(slug)event.respondWith(fetch(req).catch(async error=>{
      // A redirect to #district loses the original #walk or #building.
      // Serve the full cached map at the district URL without navigating.
      const saved=await (await caches.open(version)).match(new URL('belvaros.html',base).href);
      if(!saved)throw error;
      return new Response(saved.body,{headers:{'Content-Type':'text/html; charset=utf-8'}});
    }));
    return;
  }
  if(!files.includes(key))return;
  event.respondWith((async()=>{
    // A purged or unreadable mobile cache must not block an online navigation.
    try{
      const cache=await caches.open(version);
      const saved=await cache.match(key);
      if(saved)return saved;
    }catch{}
    return fetch(req);
  })());
});
