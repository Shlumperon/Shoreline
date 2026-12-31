// Keeps the app's own files on the phone, so it opens without reception. Nothing from the
// backend is stored here: posts, photos and anything private always come from the network.
// Esri's imagery is not stored either, their terms do not allow it.
const VERSION = '5cea010c81', FILES = ["./","./start.js","./manifest.webmanifest","./icons/icon-192.png","./zones/shore.json","./assets/index-DAn7wkns.js","./assets/privacy-wkzpSXF_.js","./assets/Coast-DUi69n4u.js","./assets/ForecastPage-BufxvwPn.js","./assets/Form-CE6EV0M2.js","./assets/Form-FpoFlluV.js","./assets/LureArt-Cvu975Zn.js","./assets/MapCard-CjyZs3aU.js","./assets/Person-CnDTMRu1.js","./assets/Queue-B8XNEOcZ.js","./assets/ReportSheet-CygAobpJ.js","./assets/Sat-BtSKZsfb.js","./assets/api-B24lAjhZ.js","./assets/api-demo-CBEqy7Bw.js","./assets/api-demo-CYqh8v-n.js","./assets/api-demo-DQce929l.js","./assets/api-demo-DcpXB9AI.js","./assets/api-demo-s-AwUStC.js","./assets/api-supabase-BuM4dwMS.js","./assets/api-supabase-CkyhkQ3q.js","./assets/api-supabase-DebPNR_z.js","./assets/api-supabase-DhsuSbFi.js","./assets/api-supabase-DuYA-QQK.js","./assets/api-supabase-Mdf_Jy1g.js","./assets/basemaps-DuET9dKx.js","./assets/brief-D2d7dtPI.js","./assets/camera-BUQsbZtQ.js","./assets/cards-BK6iUYHA.js","./assets/cards-BQmNYkEZ.js","./assets/coast-BJe4biGN.js","./assets/coast-Dl5sK3pI.js","./assets/engine-BTFuw80Z.js","./assets/errors-CXs_4-gU.js","./assets/frames-CVcDTXcN.js","./assets/gather-B_LQR2tO.js","./assets/gather-Ks_27jsa.js","./assets/hooks-CSJKwXAR.js","./assets/kept-gbSi43_n.js","./assets/last-CgW8U6FQ.js","./assets/library-Bm3L5u3f.js","./assets/lures-DrhCcHT5.js","./assets/marks-CIfU5znU.js","./assets/marks-CT-49bHn.js","./assets/motion-Cnhfh1Gq.js","./assets/own-BPbPqa5x.js","./assets/people-BSh94aCv.js","./assets/phone-C-4tAu3O.js","./assets/phone-nBblXIeT.js","./assets/photo-B8hJ7JOx.js","./assets/picture-BG01LEwG.js","./assets/places-BCaRXpjh.js","./assets/plan-DMCtmQpF.js","./assets/preload-helper-zXA_Xm6D.js","./assets/questions-demo-BVVcUCDJ.js","./assets/questions-supabase-DJ84-piR.js","./assets/regions-sGcFQba2.js","./assets/router-DNAoysTM.js","./assets/router-Dkvn4T9d.js","./assets/rules-BAkinyzW.js","./assets/scene-IcjnLyjK.js","./assets/sea-now-DhzpDc1b.js","./assets/session-0eLJyUYi.js","./assets/sessions-D7DD8jkn.js","./assets/sessions-demo-Cb7Yfzfh.js","./assets/sessions-supabase-BkMBYGXS.js","./assets/share-picture-CagEM5wQ.js","./assets/shelf-CIghpY4a.js","./assets/shot-C_VUbtmd.js","./assets/simple-CERezJVv.js","./assets/species-ZL2L5T2G.js","./assets/species-aJDJ6YZY.js","./assets/square-WsT_DO7l.js","./assets/store-CGlLEfkz.js","./assets/sun-Du3YKiH2.js","./assets/talk--rf4ne3Z.js","./assets/towns-D-UwckZi.js","./assets/try-CY-TNXxR.js","./assets/ui-DFfF0lnZ.js","./assets/walker-B-kiEtRW.js","./assets/where-Gg51NySn.js","./assets/words-BHKWPm7I.js","./assets/words-DFzsnWc7.js","./assets/Coast-D0jvez0E.css","./assets/ForecastPage-9534ew9c.css","./assets/Person-BMHx6py_.css","./assets/index-EpmHrqr2.css","./assets/library-DDTGWYIc.css","./assets/maplibre-gl-worker-tJrXzpuJ.js","./assets/motion-CN-KgNRg.css","./assets/privacy-DllS47V4.css","./assets/sessions-DcXIfqnV.css","./assets/ui-CtSpx8Dp.css"]
// A copy beside another copy of the app has a name of its own, see src/core/own.ts, and leaves the other's files alone.
const OWN = 'shoreline-trial-', SHELL = OWN + 'shell-' + VERSION, KEEP = OWN + 'keep-83867d281d', MAX = 600
// Small pictures of every fish and lure, and the fishing rules: fetched quietly after the first start.
const STOCK = ["./rules/rules.json","./rules/zones.json","./art/s/amber.webp","./art/s/annular.webp","./art/s/aureus.webp","./art/s/bass.webp","./art/s/blade.webp","./art/s/blue.webp","./art/s/blue_parrot.webp","./art/s/bluefin.webp","./art/s/bluefin_trevally.webp","./art/s/bluespot.webp","./art/s/bogue.webp","./art/s/bonito.webp","./art/s/bread.webp","./art/s/bucktail.webp","./art/s/butterfly_ray.webp","./art/s/carp.webp","./art/s/cat.webp","./art/s/chicken.webp","./art/s/comb_grouper.webp","./art/s/conger.webp","./art/s/coral_grouper.webp","./art/s/corb.webp","./art/s/corn.webp","./art/s/cornetfish.webp","./art/s/crab.webp","./art/s/crank.webp","./art/s/cuda.webp","./art/s/cuttlefish.webp","./art/s/dentex.webp","./art/s/dorado.webp","./art/s/dough.webp","./art/s/dusky_rabbit.webp","./art/s/earthworm.webp","./art/s/eel.webp","./art/s/eelcat.webp","./art/s/egi.webp","./art/s/frog.webp","./art/s/galilee.webp","./art/s/garra.webp","./art/s/giant_trevally.webp","./art/s/gilthead.webp","./art/s/goatfish.webp","./art/s/gold_grouper.webp","./art/s/goldband.webp","./art/s/goldfish.webp","./art/s/grass_carp.webp","./art/s/great_barracuda.webp","./art/s/grouper.webp","./art/s/grub.webp","./art/s/grunt.webp","./art/s/guitarfish.webp","./art/s/hafaf.webp","./art/s/himri.webp","./art/s/jig.webp","./art/s/jighead.webp","./art/s/kabura.webp","./art/s/lavnun.webp","./art/s/leerfish.webp","./art/s/lion.webp","./art/s/lipless.webp","./art/s/livebait.webp","./art/s/lizard.webp","./art/s/lmullet.webp","./art/s/loligo.webp","./art/s/long.webp","./art/s/maggot.webp","./art/s/marmir.webp","./art/s/meagre.webp","./art/s/minnow.webp","./art/s/moray.webp","./art/s/mouthbrooder.webp","./art/s/mullet.webp","./art/s/mussel.webp","./art/s/napoleon.webp","./art/s/needlefish.webp","./art/s/nile_tilapia.webp","./art/s/octopus.webp","./art/s/ornate_wrasse.webp","./art/s/painted_comber.webp","./art/s/pandora.webp","./art/s/parrotfish.webp","./art/s/peacock_bass.webp","./art/s/pencil.webp","./art/s/pomp.webp","./art/s/popper.webp","./art/s/puffer.webp","./art/s/puntazzo.webp","./art/s/queenfish.webp","./art/s/rabbit.webp","./art/s/rainbow_wrasse.webp","./art/s/red.webp","./art/s/redsea_goat.webp","./art/s/ribbonfish.webp","./art/s/runner.webp","./art/s/sabiki.webp","./art/s/saddle.webp","./art/s/salema.webp","./art/s/sandbar_shark.webp","./art/s/sardine.webp","./art/s/sardinella.webp","./art/s/scad.webp","./art/s/scorpion.webp","./art/s/sergeant.webp","./art/s/shrimp.webp","./art/s/shrimpscad.webp","./art/s/silver_carp.webp","./art/s/slowjig.webp","./art/s/soft.webp","./art/s/softshrimp.webp","./art/s/softworm.webp","./art/s/sohal.webp","./art/s/soldierfish.webp","./art/s/sole.webp","./art/s/spanish_mackerel.webp","./art/s/spinner.webp","./art/s/spinnerbait.webp","./art/s/spoon.webp","./art/s/squid.webp","./art/s/stingray.webp","./art/s/stonefish.webp","./art/s/sweeper.webp","./art/s/swimbait.webp","./art/s/threadfin.webp","./art/s/titan_trigger.webp","./art/s/triggerfish.webp","./art/s/tripletail.webp","./art/s/trout.webp","./art/s/tunny.webp","./art/s/tvarnun.webp","./art/s/two.webp","./art/s/umbrina.webp","./art/s/unknown.webp","./art/s/weed.webp","./art/s/weever.webp","./art/s/white.webp","./art/s/white_grouper.webp","./art/s/white_trevally.webp","./art/s/whiting.webp","./art/s/worm.webp","./art/s/zebra.webp","./map/simple.json"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  // Also clears what the first edition of the app left behind.
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith(OWN) && k !== SHELL && k !== KEEP).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
const page = async (req) => {
  const c = await caches.open(SHELL)
  try {
    const r = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 5000))])
    if (!r.ok) throw new Error('bad')
    return r
  } catch {
    return (await c.match('./')) ?? Response.error()
  }
}
const kept = async (req) => {
  const hit = await caches.match(req)
  if (hit) return hit
  let r
  try { r = await fetch(req) } catch (e) {
    // Without reception a large painting is replaced by its small version.
    const small = req.url.match(/\/art\/([a-z0-9_]+\.webp)$/)
    const hit = small && await caches.match('./art/s/' + small[1])
    if (hit) return hit
    throw e
  }
  if (r.ok) {
    const c = await caches.open(KEEP)
    await c.put(req, r.clone())
    const keys = await c.keys()
    for (const k of keys.slice(0, Math.max(0, keys.length - MAX))) await c.delete(k)
  }
  return r
}
const stock = async () => {
  const c = await caches.open(KEEP), have = new Set((await c.keys()).map((r) => r.url))
  for (const f of STOCK) {
    if (have.has(new URL(f, location.href).href)) continue
    const r = await fetch(f)
    if (r.ok) await c.put(f, r)
  }
}
self.addEventListener('message', (e) => { if (e.data === 'stock') e.waitUntil(stock().catch(() => {})) })
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  if (e.request.mode === 'navigate') e.respondWith(page(e.request))
  else e.respondWith(kept(e.request))
})
